import { findBy, get, newRecordId, patch, put, setting } from '../db/records';
import { transaction } from '../db';
import { HttpError } from '../http';
import { cleanLine, cleanPath, cleanText, cleanVisitId, requireEmail } from '../validate';
import { logActivity, notify } from './activity';
import { receiveEnquiry } from './enquiries';

/**
 * Conversations with visitors. A message is [who, text, name]:
 *   0 assistant, 1 visitor, 2 person from the team, 3 note about the conversation
 * The state (h) is: '' with the assistant, 'wait' waiting for a person, 'on' with a person,
 * 'left' left an email address, 'end' finished.
 */
const ASSISTANT = 0;
const VISITOR = 1;
const STAFF = 2;
const NOTE = 3;

const VISITOR_AWAY = 90 * 1000;
const TYPING = 3500;
const STAFF_AWAY = 75 * 1000;
const RESUME_LIMIT = 30 * 60 * 1000;
const MAX_MESSAGES = 400;

/** Who is present right now. This changes every second, so it stays in memory. */
const KEY = Symbol.for('nair.presence');
const presence = (globalThis[KEY] ??= { visitors: new Map(), staff: new Map() });

const isOpen = (talk) => talk.h === 'wait' || talk.h === 'on';
const touchVisitor = (id, fields) =>
  presence.visitors.set(id, { ...presence.visitors.get(id), seenAt: Date.now(), ...fields });

export const markStaffAvailable = (userId, available) =>
  available ? presence.staff.set(userId, Date.now()) : presence.staff.delete(userId);

const isTeamAway = () => ![...presence.staff.values()].some((seenAt) => Date.now() - seenAt < STAFF_AWAY);

/** What the admin panel shows beside each open conversation. */
export function visitorPresence() {
  const now = Date.now();
  const result = {};
  for (const [id, visitor] of presence.visitors) {
    if (now - visitor.seenAt > RESUME_LIMIT) presence.visitors.delete(id);
    else
      result[id] = {
        here: now - visitor.seenAt < VISITOR_AWAY,
        typing: now - (visitor.typedAt || 0) < TYPING,
        page: visitor.page,
      };
  }
  return result;
}

const add = (talk, ...messages) => ({ m: [...talk.m, ...messages].slice(-MAX_MESSAGES), at: Date.now() });

function stateForVisitor(id) {
  const talk = get('talks', id);
  return {
    h: talk.h || '',
    hn: talk.hn || '',
    typing: talk.h === 'on' && Date.now() - (presence.visitors.get(id)?.staffTypedAt || 0) < TYPING,
    staff: talk.m.filter((message) => message[0] >= STAFF),
  };
}

function logMessages(id, input) {
  const messages = (Array.isArray(input.messages) ? input.messages : [])
    .slice(0, 4)
    .filter((message) => Array.isArray(message))
    .map(([who, text]) => [who === VISITOR ? VISITOR : ASSISTANT, cleanText(text, 6000)]);
  if (!messages.length) return { ok: true };
  const talk = get('talks', id) || { id, m: [], open: 1, want: 0, h: '' };
  const visit = cleanVisitId(input.visit);
  put('talks', id, {
    ...talk,
    ...add(talk, ...messages),
    via: cleanLine(input.via, 30) || 'Typed',
    who: cleanLine(input.name, 120) || talk.who || visit || 'Visitor',
    want: talk.want || (input.want ? 1 : 0),
    open: 1,
  });
  if (input.unanswered) saveOpenQuestion(cleanLine(messages[0][1], 160));
  return { ok: true };
}

function saveOpenQuestion(question) {
  if (!question) return;
  const known = findBy('miss', 'q', question)[0];
  if (known) {
    patch('miss', known.id, { n: known.n + 1, at: Date.now() });
    return;
  }
  const id = newRecordId('Q');
  put('miss', id, { id, q: question, n: 1, at: Date.now() });
}

const VISITOR_ACTIONS = {
  log: logMessages,

  ask(id) {
    if (setting('feat').hand === false) throw new HttpError(403, 'Talking with a person is switched off.');
    patch('talks', id, { h: 'wait', hn: '', hi: '', want: 1, open: 1, at: Date.now() });
    notify('A visitor is waiting to talk with a person', 'nair/talks');
    return { ...stateForVisitor(id), away: isTeamAway() };
  },

  poll: stateForVisitor,

  resume(id) {
    const talk = get('talks', id);
    if (!isOpen(talk) || Date.now() - talk.at > RESUME_LIMIT)
      throw new HttpError(410, 'This conversation has ended.');
    return { ...stateForVisitor(id), messages: talk.m };
  },

  typing(id) {
    touchVisitor(id, { typedAt: Date.now() });
    return { ok: true };
  },

  say(id, input) {
    const talk = get('talks', id);
    if (!isOpen(talk)) throw new HttpError(409, 'This conversation has ended.');
    const text = cleanText(input.text, 4000);
    if (!text) throw new HttpError(400, 'Please write a message.');
    touchVisitor(id, { typedAt: 0 });
    patch('talks', id, { ...add(talk, [VISITOR, text]), open: 1 });
    return { ok: true };
  },

  end(id) {
    const talk = get('talks', id);
    if (!isOpen(talk)) return { ok: true };
    const words = talk.h === 'wait' ? 'The visitor stopped waiting' : 'The visitor ended the chat';
    patch('talks', id, { ...add(talk, [NOTE, words]), h: 'end' });
    return { ok: true };
  },

  email(id, input) {
    const talk = get('talks', id);
    const email = requireEmail(input.email);
    const asked = talk.m
      .filter((message) => message[0] === VISITOR)
      .slice(-3)
      .map((message) => message[1]);
    receiveEnquiry({
      source: 'chat',
      name: cleanLine(input.name, 120) || 'Visitor from chat',
      email,
      message: asked.join(' / '),
      page: input.page,
      visit: input.visit,
    });
    patch('talks', id, { ...add(talk, [NOTE, 'The visitor left an email: ' + email]), h: 'left' });
    return { ok: true };
  },
};

export function visitorRequest(id, input) {
  if (!/^K[0-9a-f]{32}$/.test(id)) throw new HttpError(404, 'This conversation does not exist.');
  const action = Object.hasOwn(VISITOR_ACTIONS, input.action) ? VISITOR_ACTIONS[input.action] : null;
  if (!action) throw new HttpError(400, 'The request could not be read.');
  if (input.action !== 'log' && !get('talks', id))
    throw new HttpError(404, 'This conversation does not exist.');
  touchVisitor(id, { page: cleanPath(input.page) });
  if (input.action === 'poll' || input.action === 'typing') return action(id, input);
  return transaction(() => action(id, input));
}

const STAFF_ACTIONS = {
  join(user, talk) {
    if (!isOpen(talk)) throw new HttpError(409, 'This visitor has left.');
    logActivity(user, { act: 'Joined a live chat', tar: talk.who || 'Visitor', mod: 'nair' });
    return {
      ...add(talk, [NOTE, user.n + ' joined the chat']),
      h: 'on',
      hn: user.n,
      hi: user.id,
      open: 0,
      want: 0,
    };
  },
  say(user, talk, input) {
    if (talk.h !== 'on' || talk.hi !== user.id) throw new HttpError(409, 'Please join this chat first.');
    const text = cleanText(input.text, 4000);
    if (!text) throw new HttpError(400, 'Please write a message.');
    touchStaffTyping(talk.id, 0);
    return { ...add(talk, [STAFF, text, user.n]), open: 0 };
  },
  end(user, talk) {
    if (!isOpen(talk)) return {};
    logActivity(user, { act: 'Ended a live chat', tar: talk.who || 'Visitor', mod: 'nair' });
    return { ...add(talk, [NOTE, user.n + ' left the chat. Nair is here again.']), h: 'end' };
  },
};

function touchStaffTyping(id, time) {
  const visitor = presence.visitors.get(id);
  if (visitor) presence.visitors.set(id, { ...visitor, staffTypedAt: time });
}

export function staffRequest(user, id, input) {
  const talk = get('talks', id);
  if (!talk) throw new HttpError(404, 'This conversation does not exist.');
  if (input.action === 'typing') {
    touchStaffTyping(id, Date.now());
    return { ok: true };
  }
  const action = Object.hasOwn(STAFF_ACTIONS, input.action) ? STAFF_ACTIONS[input.action] : null;
  if (!action) throw new HttpError(400, 'The request could not be read.');
  return transaction(() => ({ talk: patch('talks', id, action(user, get('talks', id), input)) }));
}
