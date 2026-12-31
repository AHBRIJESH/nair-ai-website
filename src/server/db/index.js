import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';
import { config } from '../config';
import { MIGRATIONS } from './schema';

/** One connection per process. It is kept on globalThis because Next.js loads each route separately. */
const KEY = Symbol.for('nair.database');

function open() {
  fs.mkdirSync(config.dataDir, { recursive: true });
  const db = new Database(path.join(config.dataDir, 'nair.db'), { timeout: 5000 });
  db.pragma('journal_mode = WAL');
  db.pragma('synchronous = NORMAL');
  db.pragma('foreign_keys = ON');
  migrate(db);
  return db;
}

function migrate(db) {
  const run = db.transaction(() => {
    const done = db.pragma('user_version', { simple: true });
    MIGRATIONS.slice(done).forEach((sql) => db.exec(sql));
    db.pragma(`user_version = ${MIGRATIONS.length}`);
  });
  run.immediate();
}

export function database() {
  if (!globalThis[KEY]) globalThis[KEY] = open();
  return globalThis[KEY];
}

const statements = new Map();

/** Prepared statements are reused, which keeps repeated queries fast. */
export function sql(text) {
  let statement = statements.get(text);
  if (!statement) {
    statement = database().prepare(text);
    statements.set(text, statement);
  }
  return statement;
}

/** Runs the work in one transaction: everything is saved, or nothing is. */
export const transaction = (work) => database().transaction(work).immediate();
