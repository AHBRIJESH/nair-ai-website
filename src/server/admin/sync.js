import { COLLECTIONS, MAPS } from '../db/schema';
import { sql, transaction } from '../db';
import { get, list, newRecordId, put, remove } from '../db/records';
import { HttpError } from '../http';
import { cleanLine } from '../validate';
import { calendarInvitation } from '../services/calendar';
import { endSessionsOf } from '../auth/sessions';
import { logActivity, notify } from '../services/activity';
import { queueEmail } from '../services/outbox';
import { setting } from '../db/records';
import { AREA_NAMES } from '@/lib/permissions';
import { checkRecord, checkValue, EDIT } from './rules';

const MAX_CHANGES = 2000;
const SAFE_ID = /^[\w\-/.*~ ]{1,200}$/;
const BLOCKED_FIELDS = new Set(['__proto__', 'constructor', 'prototype']);

function merge(before, fields) {
  const after = { ...before };
  for (const [field, value] of Object.entries(fields || {})) {
    if (BLOCKED_FIELDS.has(field)) continue;
    if (value === null && before && field in before) delete after[field];
    else after[field] = value;
  }
  return after;
}

/* ---------- things that happen because a record was changed ---------- */
const money = (value) => '$' + Number(value || 0).toLocaleString('en-US', { maximumFractionDigits: 2 });
const total = (items) => items.reduce((sum, item) => sum + item.q * item.r, 0);

function sendProposal(before, after) {
  if (after.st !== 'Sent' || before?.st === 'Sent') return;
  const lead = get('leads', after.lead);
  if (!lead?.em) return;
  const steps = after.steps
    .split('\n')
    .filter(Boolean)
    .map((step, index) => `${index + 1}. ${step}`)
    .join('\n');
  queueEmail(lead.em, after.t, {
    heading: after.t,
    body: `${after.intro}\n\n${steps}`,
    table: [
      ...after.items.map((item) => [item.q > 1 ? `${item.t}, ${item.q}` : item.t, money(item.q * item.r)]),
      ['Total', money(total(after.items) * (1 + (Number(after.tax) || 0) / 100))],
    ],
    buttonText: 'Talk about this proposal',
    buttonLink: '/book',
  });
}

function tellGuest(before, after) {
  if (!after.em) return;
  const moved = before && before.at !== after.at && after.st === 'Confirmed';
  const decided = before?.st !== after.st && ['Confirmed', 'Cancelled'].includes(after.st);
  if (!moved && !decided) return;
  const isCancelled = after.st === 'Cancelled';
  const word = isCancelled ? 'cancelled' : moved && !decided ? 'moved' : 'confirmed';
  const when = new Date(after.at).toLocaleString('en-US', {
    timeZone: 'America/New_York',
    dateStyle: 'full',
    timeStyle: 'short',
  });
  queueEmail(after.em, `Your meeting is ${word}`, {
    heading: `Your meeting is ${word}`,
    body: isCancelled
      ? `The meeting on ${when}, New York time, will not take place. You can choose another time whenever you like.`
      : `We look forward to talking with you.\n\nBring one task your team repeats every week. Please leave private data out.`,
    table: isCancelled
      ? []
      : [
          ['Meeting', after.k],
          ['When', `${when}, New York time`],
          ['Length', `${after.min} minutes`],
        ],
    buttonText: isCancelled ? 'Choose another time' : '',
    buttonLink: '/book',
    calendar: calendarInvitation({
      id: after.id,
      start: after.at,
      minutes: after.min,
      title: 'NAIR.AI: ' + after.k,
      organizer: setting('links').email,
      guest: after.em,
      cancelled: isCancelled,
    }),
  });
}

const EFFECTS = {
  props: sendProposal,
  books: tellGuest,
  users(before, after) {
    if (!after || after.st !== 'Active' || after.role !== before.role) endSessionsOf(before.id);
  },
};

/* ---------- saving ---------- */
function changeRecord(collection, id, change, access) {
  const before = get(collection, id);
  const after = change.del
    ? null
    : { ...merge(before, change.set), ...(collection === 'hidden' ? { p: id } : { id }) };
  if (change.del && !before) return;
  if (!change.del && before && JSON.stringify(before) === JSON.stringify(after)) return;
  const checked = checkRecord(collection, before, after, access);
  if (checked) put(collection, id, checked);
  if (checked || collection === 'users') EFFECTS[collection]?.(before, checked);
  if (!checked) remove(collection, id);
}

/** Moves a record to the bin. The copy is taken from the database, not from the browser. */
function moveToBin({ id, c: collection, x: recordId, n: name }, access) {
  if (!COLLECTIONS[collection]) throw new HttpError(400, 'The request could not be read.');
  const record = get(collection, recordId);
  if (!record) return;
  changeRecord(collection, recordId, { del: true }, access);
  put('trash', id, {
    id,
    L: collection,
    x: record,
    n: cleanLine(name, 200),
    at: Date.now(),
    by: access.user.n,
  });
}

function bringBack(id, access) {
  const item = get('trash', id);
  if (!item) throw new HttpError(404, 'This item is no longer in the bin.');
  access.need('settings', EDIT);
  // Restoring a person who was deleted would bring back an account without a password.
  if (item.L === 'users') access.need('users', 3);
  put(item.L, String(item.x.key || item.x.p || item.x.id), item.x);
  remove('trash', id);
}

/** Saves the changes of one person. Everything is checked first, and nothing is saved if one part is refused. */
export function applyChanges(access, payload) {
  const changes = Array.isArray(payload.changes) ? payload.changes : [];
  if (changes.length > MAX_CHANGES) throw new HttpError(413, 'That is too much at once.');

  return transaction(() => {
    for (const change of changes) {
      const { c: name } = change;
      const id = String(change.id);
      if (!SAFE_ID.test(id)) throw new HttpError(400, 'The request could not be read.');
      if (COLLECTIONS[name]) changeRecord(name, id, change, access);
      else if (MAPS[name]) {
        const before = get(name, id);
        const after = checkValue(name, id, before, change.del ? null : merge(before, change.set), access);
        if (after) put(name, id, after);
        else remove(name, id);
      } else throw new HttpError(400, 'The request could not be read.');
    }
    for (const item of payload.bin || []) moveToBin(item, access);
    for (const id of payload.restore || []) bringBack(String(id), access);
    for (const id of payload.erase || []) {
      access.need('settings', EDIT);
      remove('trash', String(id));
    }
    for (const entry of (payload.log || []).slice(0, 50)) {
      logActivity(access.user, {
        act: cleanLine(entry.act, 120),
        tar: cleanLine(entry.tar, 200),
        mod: AREA_NAMES[entry.mod] ? entry.mod : '',
        det: cleanLine(entry.det, 300),
      });
    }
    for (const note of (payload.notes || []).slice(0, 10)) {
      notify(cleanLine(note.t, 200), /^[a-z]+(\/[\w\-~:.]*)*$/.test(note.link || '') ? note.link : '');
    }
    return { ok: true };
  });
}

/* ---------- requests about personal data ---------- */
const recordsOf = (email) => ({
  leads: list('leads').filter((record) => same(record.em, email)),
  subs: list('subs').filter((record) => same(record.em, email)),
  books: list('books').filter((record) => same(record.em, email)),
  seats: list('events').flatMap((event) =>
    event.reg.filter((seat) => same(seat.em, email)).map((seat) => ({ event: event.t, ...seat })),
  ),
  emails: list('out')
    .filter((record) => same(record.to, email))
    .map(({ message, ...record }) => record),
});
const same = (a, b) => String(a || '').toLowerCase() === String(b || '').toLowerCase();

/** Prepares a copy of everything about one person, or deletes it from every place. */
export function answerDataRequest(access, id) {
  access.need('consent', 3);
  return transaction(() => {
    const request = get('dreq', id);
    if (!request || request.done) throw new HttpError(404, 'This request has already been answered.');
    const found = recordsOf(request.em);
    const total_ = Object.values(found).reduce((sum, records) => sum + records.length, 0);
    const isDelete = request.k === 'Delete my data';
    if (isDelete) {
      const visitIds = new Set(found.leads.map((lead) => lead.ses).filter(Boolean));
      const names = new Set(found.leads.map((lead) => lead.n));
      for (const name of ['leads', 'subs', 'books']) found[name].forEach((record) => remove(name, record.id));
      found.emails.forEach((record) => remove('out', record.id));
      list('events').forEach((event) => {
        const reg = event.reg.filter((seat) => !same(seat.em, request.em));
        if (reg.length !== event.reg.length) put('events', event.id, { ...event, reg });
      });
      visitIds.forEach((visit) => remove('visits', visit));
      list('talks')
        .filter(
          (talk) =>
            visitIds.has(talk.who) ||
            names.has(talk.who) ||
            JSON.stringify(talk.m).toLowerCase().includes(request.em.toLowerCase()),
        )
        .forEach((talk) => remove('talks', talk.id));
      list('trash')
        .filter((item) => same(item.x?.em, request.em))
        .forEach((item) => remove('trash', item.id));
    }
    put('dreq', id, { ...request, done: Date.now(), em: isDelete ? 'Removed' : request.em });
    logActivity(access.user, {
      act: isDelete ? 'Deleted a person’s data' : 'Prepared a copy of data',
      tar: isDelete ? 'Data request ' + id : request.em,
      mod: 'consent',
      det: total_ + ' records',
    });
    return { deleted: isDelete, records: isDelete ? null : found, total: total_ };
  });
}

/** Removes the records that the demo script added. Real records are never marked. */
export function removeSampleData(access) {
  access.need('settings', 3);
  return transaction(() => {
    let removed = 0;
    for (const name of Object.keys(COLLECTIONS)) {
      for (const { id } of sql(
        `SELECT id FROM ${COLLECTIONS[name].table} WHERE json_extract(data, '$.smp') = 1`,
      ).all()) {
        remove(name, id);
        removed += 1;
      }
    }
    list('users')
      .filter((user) => user.smp)
      .forEach((user) => remove('users', user.id));
    remove('settings', 'sample');
    logActivity(access.user, { act: 'Removed sample data', tar: removed + ' records', mod: 'settings' });
    return { ok: true, removed };
  });
}

export { newRecordId };
