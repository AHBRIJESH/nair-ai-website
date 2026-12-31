import { api, ApiError } from './api';
import { app } from './state';
import { forgetSessions } from './records';
import { toast } from './ui';

/**
 * The panel works on a copy of the records in memory. After each change this file compares the copy with
 * what the server last sent, and sends only the differences. Every few seconds it also asks the server
 * for the changes of other people and of the website.
 */

/** Records that people change in the panel. Everything else is written by the server. */
const EDITABLE = [
  'leads',
  'props',
  'books',
  'clients',
  'projects',
  'invoices',
  'posts',
  'comments',
  'events',
  'media',
  'subs',
  'mails',
  'camps',
  'qa',
  'miss',
  'talks',
  'xpages',
  'hidden',
  'people',
  'logos',
  'dreq',
  'users',
  'roles',
];
const NEWEST_FIRST = new Set([
  'leads',
  'props',
  'tools',
  'clients',
  'projects',
  'invoices',
  'posts',
  'comments',
  'media',
  'subs',
  'camps',
  'out',
  'miss',
  'talks',
  'consents',
  'dreq',
  'visits',
  'audit',
  'logins',
  'notes',
  'trash',
  'hist',
]);
/** Lists that the server keeps inside the settings. */
const LISTS = ['want', 'novid', 'erp'];
const NOT_SENT = ['mail', 'sample', ...LISTS, 'goals'];

const POLL = 2000;
const POLL_DURING_CHAT = 1200;
const POLL_IN_BACKGROUND = 5000;
const ACTIVE_FOR = 60000;

const idOf = (name, record) =>
  name === 'hidden' ? record.p : name === 'consents' || name === 'logins' ? record.key : record.id;

let saved = new Map();
let revision = 0;
let queue = emptyQueue();
let sentCount = 0;
let sending = Promise.resolve();
let saveTimer = 0;
let pollTimer = 0;
let listeners = null;

function emptyQueue() {
  return { log: [], notes: [], bin: [], restore: [], erase: [] };
}

/* ---------- from the server ---------- */
export async function reload() {
  const state = await api('/api/admin/state');
  const { settings, draft, live, seo, forms } = state.values;
  app.db = {
    ...state.collections,
    settings,
    goals: settings.goals,
    want: settings.want?.list || [],
    novid: settings.novid?.list || [],
    erp: settings.erp?.list || [],
    sample: !!settings.sample,
    cms: { draft, live, hist: state.collections.hist },
    seo,
    forms,
    presence: state.presence,
    system: state.system,
  };
  app.user = app.db.users.find((user) => user.id === state.me);
  revision = state.revision;
  queue = emptyQueue();
  saved = snapshot();
  forgetSessions();
  startPolling();
}

/** Puts one record from the server into the copy in memory. */
export function replaceRecord(name, id, record) {
  const list = name === 'hist' ? app.db.cms.hist : app.db[name];
  if (!list) return;
  const index = list.findIndex((item) => idOf(name, item) === id);
  if (index >= 0) {
    if (name === 'users') replaceFields(list[index], record);
    else list[index] = record;
  } else if (NEWEST_FIRST.has(name)) list.unshift(record);
  else list.push(record);
  if (EDITABLE.includes(name) || name === 'hist') saved.set(name + '|' + id, JSON.stringify(record));
}

function replaceFields(target, source) {
  Object.keys(target).forEach((field) => delete target[field]);
  Object.assign(target, source);
}

function replaceValue(name, id, value) {
  if (name === 'settings') {
    app.db.settings[id] = value;
    if (id === 'goals') app.db.goals = value;
    if (LISTS.includes(id)) app.db[id] = value.list;
    if (id === 'sample') app.db.sample = true;
  } else if (name === 'draft' || name === 'live') app.db.cms[name][id] = value;
  else app.db[name][id] = value;
  if (name === 'forms') return;
  saved.set(name + '|' + id, JSON.stringify(value));
}

function removeRecord(name, id) {
  saved.delete(name + '|' + id);
  if (name === 'draft' || name === 'live') delete app.db.cms[name][id];
  else if (name === 'seo') delete app.db.seo[id];
  else if (Array.isArray(app.db[name]))
    app.db[name] = app.db[name].filter((record) => idOf(name, record) !== id);
}

/** Asks for everything that changed since the last time. */
export async function refresh() {
  if (!app.user) return;
  const lastUsed = listeners ? listeners.lastActivity() : 0;
  const isActive = Date.now() - lastUsed < ACTIVE_FOR ? 1 : 0;
  const sentBefore = sentCount;
  const news = await api(`/api/admin/changes?since=${revision}&active=${isActive}`);
  // An answer that is older than our own last change would undo it on the screen, so it is asked again.
  if (!app.user || sentBefore !== sentCount) return;
  app.db.presence = news.presence;
  if (news.revision === revision) return;

  const pending = differences();
  const isPending = (name, id) => pending.some((change) => change.c === name && change.id === id);
  const changedNames = new Set();
  const newNotes = [];
  let waiting = false;

  for (const [name, id, record] of news.changed) {
    if (isPending(name, id)) continue;
    const before = Array.isArray(app.db[name]) && app.db[name].find((item) => idOf(name, item) === id);
    if (before && JSON.stringify(before) === JSON.stringify(record)) continue;
    if (name === 'talks' && record.h === 'wait' && before?.h !== 'wait') waiting = true;
    if (name === 'notes' && !before && !record.read) newNotes.push(record);
    replaceRecord(name, id, record);
    changedNames.add(name);
  }
  for (const [name, id, value] of news.values) {
    if (isPending(name, id) || JSON.stringify(value) === saved.get(name + '|' + id)) continue;
    replaceValue(name, id, value);
    changedNames.add(name);
  }
  for (const [name, id] of news.deleted) {
    removeRecord(name, id);
    changedNames.add(name);
  }
  revision = news.revision;
  if (changedNames.has('visits')) forgetSessions();
  if (changedNames.size && listeners) listeners.onNews({ names: changedNames, waiting, notes: newNotes });
}

/* ---------- to the server ---------- */
function* records() {
  for (const name of EDITABLE) for (const record of app.db[name]) yield [name, idOf(name, record), record];
  for (const record of app.db.cms.hist) yield ['hist', record.id, record];
  for (const [name, values] of [
    ['draft', app.db.cms.draft],
    ['live', app.db.cms.live],
    ['seo', app.db.seo],
  ]) {
    for (const [id, value] of Object.entries(values)) yield [name, id, value];
  }
  for (const [id, value] of Object.entries(app.db.settings))
    if (!NOT_SENT.includes(id)) yield ['settings', id, value];
  yield ['settings', 'goals', app.db.goals];
  for (const id of LISTS) yield ['settings', id, { list: app.db[id] }];
}

function snapshot() {
  const result = new Map();
  for (const [name, id, record] of records()) result.set(name + '|' + id, JSON.stringify(record));
  return result;
}

function changedFields(before, after) {
  const fields = {};
  for (const [field, value] of Object.entries(after)) {
    if (value !== undefined && JSON.stringify(value) !== JSON.stringify(before[field])) fields[field] = value;
  }
  for (const field of Object.keys(before)) if (after[field] === undefined) fields[field] = null;
  return fields;
}

function differences() {
  const changes = [];
  const seen = new Set();
  const binned = new Set(queue.bin.map((item) => item.c + '|' + item.x));
  for (const [name, id, record] of records()) {
    const key = name + '|' + id;
    seen.add(key);
    const json = JSON.stringify(record);
    const before = saved.get(key);
    if (json === before) continue;
    if (!before && LISTS.includes(id) && !record.list.length) continue;
    const set = changedFields(before ? JSON.parse(before) : {}, record);
    changes.push({ c: name, id, set });
  }
  for (const key of saved.keys()) {
    if (seen.has(key) || binned.has(key)) continue;
    const [name, ...rest] = key.split('|');
    if (name !== 'settings') changes.push({ c: name, id: rest.join('|'), del: true });
  }
  return changes;
}

async function send() {
  if (!app.user) return;
  const changes = differences();
  const work = queue;
  const hasWork = Object.values(work).some((list) => list.length);
  if (!changes.length && !hasWork) return;
  const after = snapshot();
  queue = emptyQueue();
  sentCount += 1;
  try {
    await api('/api/admin/changes', {
      method: 'POST',
      json: { changes, ...work },
      keepalive: changes.length < 20,
    });
    sentCount += 1;
    for (const { c, id } of changes) {
      const key = c + '|' + id;
      if (after.has(key)) saved.set(key, after.get(key));
      else saved.delete(key);
    }
    work.bin.forEach((item) => saved.delete(item.c + '|' + item.x));
  } catch (error) {
    if (error.status === 401) return;
    if (error instanceof ApiError && error.status) {
      // The server refused the change, so the panel goes back to what is really saved.
      toast(error.message, 'bad');
      await reload();
      listeners?.onNews({ names: new Set(EDITABLE), waiting: false, notes: [] });
    } else {
      queue = { ...work, log: [...work.log, ...queue.log] };
      toast('Not saved yet. Trying again in a moment.', 'bad');
      setTimeout(save, 4000);
    }
  }
}

/** Saves everything that changed. Calls that follow each other are sent one after another. */
export function save() {
  clearTimeout(saveTimer);
  sending = sending.then(send);
  return sending;
}

/** Used while somebody is typing. */
export function saveSoon() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(save, 700);
}

export function log(action, target, area, detail = '') {
  queue.log.push({ act: action, tar: target, mod: area, det: detail });
  saveSoon();
}

export function note(text, link) {
  queue.notes.push({ t: text, link });
}

export function sendToBin(name, record, title) {
  queue.bin.push({ id: 'X' + idOf(name, record) + Date.now(), c: name, x: idOf(name, record), n: title });
}
export const restoreFromBin = (id) => queue.restore.push(id);
export const eraseFromBin = (id) => queue.erase.push(id);

/* ---------- asking for news ---------- */
export function connect(callbacks) {
  listeners = callbacks;
}

export function disconnect() {
  clearTimeout(pollTimer);
  clearTimeout(saveTimer);
  listeners = null;
}

export function clearState() {
  clearTimeout(pollTimer);
  app.user = null;
  forgetSessions();
}

const isChatOpen = () => app.db.talks.some((talk) => talk.h === 'wait' || talk.h === 'on');

function startPolling() {
  clearTimeout(pollTimer);
  const wait = document.hidden ? POLL_IN_BACKGROUND : isChatOpen() ? POLL_DURING_CHAT : POLL;
  pollTimer = setTimeout(async () => {
    try {
      await sending;
      await refresh();
    } catch (error) {
      if (error.status === 401) {
        listeners?.onSignedOut();
        return;
      }
    }
    if (app.user && listeners) startPolling();
  }, wait);
}
