import { findBy, get, list, newRecordId, patch, put, setting } from '../db/records';
import { transaction } from '../db';
import { HttpError } from '../http';
import {
  cleanNumber,
  cleanPath,
  cleanText,
  cleanVisitId,
  cleanLine,
  requireEmail,
  requireLine,
} from '../validate';
import { notify } from './activity';
import { emailCompany, sendTemplate } from './outbox';
import { countForm } from './visits';

const DAY = 24 * 60 * 60 * 1000;
const isoDay = (time) => new Date(time).toISOString().slice(0, 10);

const SOURCES = {
  contact: 'Contact form',
  popup: 'Website popup',
  booking: 'Booking',
  chat: 'Chat with a person',
};
const FORM_NAMES = { contact: 'Contact form', popup: 'Website popup', booking: 'Book a meeting' };

/** Creates a follow-up, or adds to the one that already exists for this email address. */
function saveLead({ name, company = '', email, phone = '', message, source, page, visit }) {
  const now = Date.now();
  const known = findBy('leads', 'em', email)[0];
  if (known) {
    patch('leads', known.id, { log: [{ at: now, t: 'Wrote again: ' + message, n: 'System' }, ...known.log] });
    return known.id;
  }
  const id = newRecordId('L');
  put('leads', id, {
    id,
    n: name,
    co: company,
    em: email,
    ph: phone,
    q: message,
    st: 'New',
    pg: page,
    next: isoDay(now + DAY),
    val: 0,
    at: now,
    by: '',
    src: SOURCES[source] || 'Website',
    ses: visit,
    log: [{ at: now, t: 'Enquiry received from the website', n: 'System' }],
  });
  return id;
}

export function receiveEnquiry(input) {
  const source = ['contact', 'popup', 'chat'].includes(input.source) ? input.source : 'contact';
  const name = requireLine(input.name, 'Please enter your name.', 120);
  const email = requireEmail(input.email);
  const message = cleanText(input.message, 4000);
  if (!message && source !== 'chat')
    throw new HttpError(400, 'Please tell us what you would like help with.');
  const phoneNumber = cleanLine(input.phone, 40);
  const country = cleanLine(input.country, 4);

  return transaction(() => {
    const lead = saveLead({
      name,
      email,
      company: cleanLine(input.company, 160),
      phone: phoneNumber && country ? `${phoneNumber} (${country})` : phoneNumber,
      message: (input.topic === 'Request a Proposal' ? 'Proposal request: ' : '') + message,
      source,
      page: cleanPath(input.page),
      visit: cleanVisitId(input.visit),
    });
    if (FORM_NAMES[source]) countForm(FORM_NAMES[source], 'sent');
    notify('New enquiry from ' + name, 'crm/' + lead);
    sendTemplate('contact', email);
    emailCompany(`New enquiry from ${name}`, [`${name} (${email}) wrote:`, message], '/admin#/crm/' + lead);
    return { ok: true };
  });
}

/* ---------- meetings ---------- */
const HALF_HOUR = 30 * 60 * 1000;
const LAST_START = 17 * 60;
const FIRST_START = 9 * 60;

const newYorkParts = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York',
  hourCycle: 'h23',
  weekday: 'short',
  hour: 'numeric',
  minute: 'numeric',
});

function isBookable(start) {
  const now = Date.now();
  if (!Number.isInteger(start) || start < now || start > now + 14 * DAY || start % HALF_HOUR) return false;
  const parts = Object.fromEntries(
    newYorkParts.formatToParts(new Date(start)).map((part) => [part.type, part.value]),
  );
  const minutes = Number(parts.hour) * 60 + Number(parts.minute);
  return !['Sat', 'Sun'].includes(parts.weekday) && minutes >= FIRST_START && minutes <= LAST_START;
}

const activeMeetings = () => list('books').filter((meeting) => meeting.st !== 'Cancelled');

/** Every half hour that is already used, so the website can show it as booked. */
export function takenTimes() {
  const now = Date.now();
  const times = new Set();
  for (const meeting of activeMeetings()) {
    if (meeting.at < now - DAY) continue;
    const first = Math.floor(meeting.at / HALF_HOUR) * HALF_HOUR;
    for (let time = first; time < meeting.at + meeting.min * 60000; time += HALF_HOUR) times.add(time);
  }
  return [...times];
}

export function bookMeeting(input) {
  const name = requireLine(input.name, 'Please enter your name.', 120);
  const email = requireEmail(input.email);
  const start = Number(input.start);
  if (!isBookable(start))
    throw new HttpError(400, 'Please choose a time on a weekday between 9 AM and 5 PM, New York time.');
  const isDemo = /demo/i.test(input.kind || '');
  const minutes = isDemo ? 45 : 30;

  return transaction(() => {
    const clash = activeMeetings().some(
      (meeting) => meeting.at < start + minutes * 60000 && meeting.at + meeting.min * 60000 > start,
    );
    if (clash) throw new HttpError(409, 'This time has just been booked. Please choose another one.');

    const kind = isDemo ? 'Personalized demo' : 'AI readiness assessment';
    const task = cleanText(input.task, 2000);
    const id = newRecordId('B');
    put('books', id, { id, at: start, n: name, em: email, k: kind, st: 'Waiting', min: minutes, q: task });
    const lead = saveLead({
      name,
      email,
      message: task || 'Booked: ' + kind,
      source: 'booking',
      page: cleanPath(input.page),
      visit: cleanVisitId(input.visit),
    });
    countForm(FORM_NAMES.booking, 'sent');
    notify('New booking from ' + name, 'crm/' + lead);
    sendTemplate('contact', email);
    const when = new Date(start).toLocaleString('en-US', {
      timeZone: 'America/New_York',
      dateStyle: 'full',
      timeStyle: 'short',
    });
    emailCompany(
      `New booking from ${name}`,
      [`${name} (${email}) asked for: ${kind}.`, `${when}, New York time.`, task],
      '/admin#/bookings',
    );
    return { ok: true };
  });
}

/* ---------- newsletter, events and tools ---------- */
export function subscribe(input) {
  const email = requireEmail(input.email);
  return transaction(() => {
    const known = findBy('subs', 'em', email)[0];
    if (known) {
      if (!known.on) patch('subs', known.id, { on: true });
      return { ok: true };
    }
    const id = newRecordId('M');
    put('subs', id, { id, em: email, at: Date.now(), src: 'Footer form', on: true });
    countForm('Newsletter', 'sent');
    notify('New subscriber: ' + email, 'news/subs');
    sendTemplate('subscribe', email);
    return { ok: true };
  });
}

export function reserveSeat(eventId, input) {
  const name = requireLine(input.name, 'Please enter your name.', 120);
  const email = requireEmail(input.email);
  return transaction(() => {
    const event = get('events', eventId);
    if (!event || !event.on || event.at < Date.now())
      throw new HttpError(404, 'This event is no longer open.');
    if (event.reg.some((seat) => seat.em.toLowerCase() === email.toLowerCase())) return { ok: true };
    if (event.reg.length >= event.seats) throw new HttpError(409, 'The last seat has just been taken.');
    patch('events', eventId, { reg: [...event.reg, { n: name, em: email, at: Date.now() }] });
    notify(`${name} reserved a seat: ${event.t}`, 'events/' + eventId);
    return { ok: true };
  });
}

export function saveAssessment(input) {
  const answers = Array.isArray(input.answers)
    ? input.answers.slice(0, 6).map((answer) => cleanLine(answer, 120))
    : [];
  if (answers.length !== 6) throw new HttpError(400, 'The assessment is not complete.');
  const id = newRecordId('Z');
  put('tools', id, {
    id,
    k: 'Assessment',
    at: Date.now(),
    who: cleanLine(input.name, 120) || 'Visitor',
    res: cleanLine(input.result, 80),
    sc: cleanNumber(input.score, 0, 20),
    ans: answers,
  });
  notify('A visitor finished the assessment', 'tools');
  return { ok: true };
}

/** The calculator sends its values again while the visitor moves the sliders. They stay one record. */
export function saveEstimate(input) {
  if (!/^E[0-9a-f]{32}$/.test(input.id || '')) throw new HttpError(400, 'The estimate could not be saved.');
  const { t, a, b, c, w } = input.values || {};
  put('tools', input.id, {
    id: input.id,
    k: 'Savings',
    at: get('tools', input.id)?.at || Date.now(),
    who: cleanLine(input.name, 120) || 'Visitor',
    v: {
      t: cleanNumber(t, 0, 100000),
      a: cleanNumber(a, 0, 1000),
      b: cleanNumber(b, 0, 1000),
      c: cleanNumber(c, 0, 10000),
      w: cleanNumber(w, 0, 53),
    },
  });
  return { ok: true };
}

/* ---------- articles ---------- */
const articleExists = (id) => /^article-[1-6]$/.test(id);

export function addComment(article, input) {
  if (!articleExists(article)) throw new HttpError(404, 'This article does not exist.');
  const name = requireLine(input.name, 'Please add your name and a comment.', 80);
  const text = cleanText(input.text, 2000);
  if (!text) throw new HttpError(400, 'Please add your name and a comment.');
  const id = newRecordId('Y');
  put('comments', id, { id, post: article, n: name, t: text, at: Date.now(), ok: false });
  notify('New comment from ' + name, 'journal');
  return { ok: true };
}

export function likeArticle(article, input) {
  if (!articleExists(article)) throw new HttpError(404, 'This article does not exist.');
  return transaction(() => {
    const id = 'A' + article.slice(8);
    const post = get('posts', id);
    if (post) patch('posts', id, { likes: Math.max(0, (post.likes || 0) + (input.on ? 1 : -1)) });
    return { ok: true };
  });
}

export const saveConsent = (input) => {
  const visit = cleanVisitId(input.visit);
  if (!visit) throw new HttpError(400, 'The choice could not be saved.');
  const key = newRecordId('C');
  put('consents', key, {
    key,
    id: visit,
    at: Date.now(),
    an: !!input.analytics,
    rec: !!input.recording && setting('priv').rec,
    ver: 'Dec 2026',
  });
  return { ok: true };
};
