import fs from 'node:fs';
import path from 'node:path';
import { config } from '../config';
import { database, transaction } from '../db';
import { HttpError } from '../http';
import { asMap, list, put, removeAll } from '../db/records';
import { COLLECTIONS, MAPS } from '../db/schema';

const folder = () => path.join(config.dataDir, 'backups');
const day = () => new Date().toISOString().slice(0, 10);
const FILE = /^nair-(\d{4}-\d{2}-\d{2})(-[a-z]+)?\.db$/;

/** Copies the database while the website keeps running. */
export async function backupDatabase(label = '') {
  fs.mkdirSync(folder(), { recursive: true });
  const file = path.join(folder(), `nair-${day()}${label ? '-' + label : ''}.db`);
  const temporary = file + '.part';
  await database().backup(temporary);
  fs.renameSync(temporary, file);
  removeOldBackups();
  return path.basename(file);
}

function removeOldBackups() {
  const limit = Date.now() - config.backupKeepDays * 24 * 60 * 60 * 1000;
  for (const name of fs.readdirSync(folder())) {
    const match = FILE.exec(name);
    if (match && Date.parse(match[1]) < limit) fs.rmSync(path.join(folder(), name));
  }
}

export function lastBackup() {
  if (!fs.existsSync(folder())) return 0;
  return Math.max(
    0,
    ...fs
      .readdirSync(folder())
      .filter((name) => FILE.test(name))
      .map((name) => fs.statSync(path.join(folder(), name)).mtimeMs),
  );
}

export const databaseSize = () =>
  Math.round(
    ['', '-wal']
      .map((ending) => path.join(config.dataDir, 'nair.db' + ending))
      .filter((file) => fs.existsSync(file))
      .reduce((total, file) => total + fs.statSync(file).size, 0) / 1024,
  );

/** Passwords, sessions and mail secrets are never part of an export. */
const EXPORT_VERSION = 1;
const NOT_RESTORED = ['users', 'roles', 'audit', 'logins', 'notes'];

export const exportRecords = () => ({
  product: 'nair-ai-website',
  version: EXPORT_VERSION,
  createdAt: new Date().toISOString(),
  collections: Object.fromEntries(Object.keys(COLLECTIONS).map((name) => [name, list(name)])),
  values: Object.fromEntries(Object.keys(MAPS).map((name) => [name, asMap(name)])),
});

/** Puts the records of an export back. People, permissions and logs stay as they are now. */
export async function restoreRecords(file) {
  if (
    file?.product !== 'nair-ai-website' ||
    file.version !== EXPORT_VERSION ||
    !file.collections ||
    !file.values
  ) {
    throw new HttpError(400, 'This file is not a backup from this panel.');
  }
  if (!file.values.settings?.brand || !file.values.settings?.priv) {
    throw new HttpError(400, 'This backup is not complete.');
  }
  await backupDatabase('restore');
  transaction(() => {
    for (const [name, records] of Object.entries(file.collections)) {
      if (!COLLECTIONS[name] || NOT_RESTORED.includes(name) || !Array.isArray(records)) continue;
      removeAll(name);
      const ordered = COLLECTIONS[name].newest ? [...records].reverse() : records;
      ordered.forEach((record) => put(name, String(record.key || record.p || record.id), record));
    }
    for (const [name, values] of Object.entries(file.values)) {
      if (!MAPS[name]) continue;
      if (name !== 'settings') removeAll(name);
      Object.entries(values).forEach(([id, value]) => put(name, id, value));
    }
  });
}
