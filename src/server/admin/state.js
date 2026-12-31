import { sql } from '../db';
import { asMap, changedSince, currentRevision, deletedSince, get, list, setting } from '../db/records';
import { COLLECTIONS, MAPS } from '../db/schema';
import { AREA_NAMES } from '@/lib/permissions';
import { databaseSize, lastBackup } from '../services/backup';
import { isMailReady, mailSettings } from '../services/mailer';
import { hasSecret } from '../services/secrets';
import { visitorPresence } from '../services/conversations';
import { uploadsSize } from '../services/uploads';

const LIMITS = {
  audit: 600,
  logins: 300,
  out: 200,
  visits: 6000,
  consents: 2000,
  talks: 400,
  hist: 80,
  trash: 200,
};

/** Collections that several areas need. A person sees them when one of these areas is open to them. */
const SEEN_FROM = {
  visits: ['home', 'sessions', 'traffic', 'urls', 'crm'],
  leads: ['crm', 'proposals'],
  props: ['proposals'],
  clients: ['clients', 'projects', 'invoices'],
  qa: ['nair'],
  events: ['events'],
  posts: ['journal', 'approve'],
  audit: ['audit', 'users'],
  logins: ['audit', 'users'],
  roles: null,
  users: null,
  media: null,
  notes: null,
  hidden: null,
  xpages: null,
  people: ['site'],
  trash: ['settings'],
};

/** A comment on one record that the panel must not show to this person returns null. */
function visible(name, record, { user, level }) {
  if (name === 'visits' && !level('sessions') && !level('crm')) return { ...record, who: undefined };
  if (name === 'users') {
    if (level('users') || record.id === user.id) return record;
    const { id, n, role, st, img } = record;
    return { id, n, role, st, img };
  }
  if (name === 'notes') {
    const area = (record.link || '').split('/')[0];
    return !AREA_NAMES[area] || level(area) ? record : null;
  }
  if (name === 'out') {
    const { message, ...rest } = record;
    return rest;
  }
  return record;
}

const canSee = (name, access) => {
  const areas = name in SEEN_FROM ? SEEN_FROM[name] : [COLLECTIONS[name].area];
  return !areas || areas.some((area) => access.level(area) > 0);
};

const canSeeMap = (name, access) =>
  name === 'settings' ||
  access.level(MAPS[name].area) > 0 ||
  (name !== 'forms' && access.level('approve') > 0);

function visibleSetting(id, value, access) {
  if (id !== 'mail') return value;
  if (!access.level('settings')) return { ok: isMailReady() };
  const mail = mailSettings();
  return {
    ...value,
    hasPassword: hasSecret('smtp_password'),
    ok: isMailReady(),
    fromEnvironment: mail?.source === 'environment',
  };
}

const seenPosition = (userId) =>
  sql('SELECT position FROM notifications_seen WHERE user_id = ?').get(userId)?.position || 0;

const withRead = (records, userId) => {
  const seen = seenPosition(userId);
  return records.map((note) => ({ ...note, read: note.at <= seen ? 1 : 0 }));
};

export function markNotesSeen(userId) {
  sql('INSERT OR REPLACE INTO notifications_seen (user_id, position) VALUES (?, ?)').run(userId, Date.now());
}

async function systemInfo(access) {
  if (!access.level('settings') && !access.level('health')) return {};
  return { databaseKb: databaseSize(), lastBackup: lastBackup(), uploads: await uploadsSize() };
}

/** Everything the panel shows, limited to what this person may open. */
export async function fullState(access) {
  const revision = currentRevision();
  const collections = {};
  for (const name of Object.keys(COLLECTIONS)) {
    collections[name] = canSee(name, access)
      ? list(name, { limit: LIMITS[name] ?? -1 })
          .map((record) => visible(name, record, access))
          .filter(Boolean)
      : [];
  }
  collections.notes = withRead(collections.notes, access.user.id);

  const values = {};
  for (const name of Object.keys(MAPS)) values[name] = canSeeMap(name, access) ? asMap(name) : {};
  values.settings.mail = visibleSetting('mail', values.settings.mail, access);

  return {
    revision,
    me: access.user.id,
    collections,
    values,
    presence: access.level('nair') ? visitorPresence() : {},
    system: await systemInfo(access),
  };
}

/** Only what has changed since the last request of this panel. */
export function changesSince(revision, access) {
  const now = currentRevision();
  const presence = access.level('nair') ? visitorPresence() : {};
  if (now === revision) return { revision: now, presence };

  const changed = [];
  for (const name of Object.keys(COLLECTIONS)) {
    if (!canSee(name, access)) continue;
    let records = changedSince(name, revision);
    if (name === 'notes') {
      const seen = withRead(
        records.map((row) => row.data),
        access.user.id,
      );
      records = records.map((row, index) => ({ ...row, data: seen[index] }));
    }
    for (const { id, data } of records) {
      const record = visible(name, data, access);
      if (record) changed.push([name, id, record]);
    }
  }
  const values = [];
  for (const name of Object.keys(MAPS)) {
    if (!canSeeMap(name, access)) continue;
    for (const { id, data } of changedSince(name, revision)) {
      values.push([name, id, name === 'settings' ? visibleSetting(id, data, access) : data]);
    }
  }
  const deleted = deletedSince(revision)
    .filter(({ collection }) =>
      COLLECTIONS[collection] ? canSee(collection, access) : canSeeMap(collection, access),
    )
    .map(({ collection, id }) => [collection, id]);
  return { revision: now, changed, values, deleted, presence };
}

export { get, setting };
