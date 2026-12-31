/**
 * Adds fictional people, visits, clients and invoices, so every screen of the admin panel can be shown.
 * Every record is marked as a sample. Remove them under Settings, Backup, "Remove all sample data".
 *
 *   npm run demo-data
 *
 * Restart the website afterwards. Do not use this on the real website.
 */
import fs from 'node:fs';
import { openDatabase } from './open-database.mjs';

const TABLES = {
  leads: 'leads',
  clients: 'clients',
  projects: 'projects',
  invoices: 'invoices',
  props: 'proposals',
  books: 'bookings',
  subs: 'subscribers',
  miss: 'open_questions',
  talks: 'conversations',
  tools: 'tool_results',
  consents: 'consent_records',
  events: 'events',
  users: 'users',
  visits: 'visits',
};
const OLDEST_FIRST = ['books', 'events', 'users', 'visits'];
const MINUTE = 60000;
const DAY = 24 * 60 * MINUTE;
const TIME_FIELDS = new Set(['at', 'last', 'paid']);

const now = Date.now();
const isoDay = (days) => new Date(now + days * DAY).toISOString().slice(0, 10);

/** Dates are kept as distances from today, so the samples always look recent. */
function withDates(value, field) {
  if (Array.isArray(value)) return value.map((item) => withDates(item));
  if (value && typeof value === 'object') {
    if ('days' in value) return isoDay(value.days);
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, withDates(item, key)]));
  }
  return TIME_FIELDS.has(field) && typeof value === 'number' && value !== 0 ? now + value * MINUTE : value;
}

const db = openDatabase();
if (db.prepare("SELECT 1 FROM settings WHERE id = 'sample'").get()) {
  console.error('The sample data is already there.');
  process.exit(1);
}
const owner = db.prepare("SELECT id FROM users WHERE json_extract(data, '$.role') = 'owner'").get();
const next = (name) =>
  db.prepare('UPDATE counters SET value = value + 1 WHERE name = ? RETURNING value').get(name).value;

function add(table, id, record) {
  db.prepare(
    `INSERT OR IGNORE INTO ${table} (id, data, position, revision, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)`,
  ).run(id, JSON.stringify(record), next('position'), next('revision'), now, now);
}

const samples = JSON.parse(fs.readFileSync(new URL('./demo-data.json', import.meta.url), 'utf8'));
db.transaction(() => {
  for (const [name, table] of Object.entries(TABLES)) {
    const records = samples[name].map((record) => withDates(record));
    if (!OLDEST_FIRST.includes(name)) records.reverse();
    for (const record of records) {
      if (record.by === 'OWNER') record.by = owner ? owner.id : '';
      add(table, record.key || record.id, record);
    }
  }
  add('settings', 'sample', { on: true });
})();
console.log('The sample data was added.');
