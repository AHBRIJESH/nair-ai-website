import { randomBytes } from 'node:crypto';
import { sql } from './index';
import { ALL_TABLES, COLLECTIONS } from './schema';

/**
 * All reading and writing of records goes through this file.
 * To move to another database later, this file and db/index.js are the ones to replace.
 */
const tableOf = (collection) => {
  const entry = ALL_TABLES[collection];
  if (!entry) throw new Error(`Unknown collection: ${collection}`);
  return entry.table;
};

const next = (counter) =>
  sql('UPDATE counters SET value = value + 1 WHERE name = ? RETURNING value').get(counter).value;

export const newRecordId = (prefix) => prefix + randomBytes(5).toString('hex').toUpperCase();

export const currentRevision = () => sql("SELECT value FROM counters WHERE name = 'revision'").get().value;

const read = (row) => (row ? JSON.parse(row.data) : null);

export function list(collection, { limit = -1 } = {}) {
  const order = COLLECTIONS[collection]?.newest ? 'DESC' : 'ASC';
  return sql(`SELECT data FROM ${tableOf(collection)} ORDER BY position ${order} LIMIT ?`)
    .all(limit)
    .map(read);
}

export const get = (collection, id) =>
  read(sql(`SELECT data FROM ${tableOf(collection)} WHERE id = ?`).get(id));

/** Finds records by one field, for example findBy('leads', 'em', 'name@company.com'). */
export const findBy = (collection, field, value) =>
  sql(`SELECT data FROM ${tableOf(collection)} WHERE lower(json_extract(data, '$.${field}')) = lower(?)`)
    .all(value)
    .map(read);

export const count = (collection) => sql(`SELECT count(*) AS total FROM ${tableOf(collection)}`).get().total;

export function put(collection, id, data) {
  const now = Date.now();
  const json = JSON.stringify(data);
  const table = tableOf(collection);
  const exists = sql(`SELECT 1 FROM ${table} WHERE id = ?`).get(id);
  if (exists) {
    sql(`UPDATE ${table} SET data = ?, revision = ?, updated_at = ? WHERE id = ?`).run(
      json,
      next('revision'),
      now,
      id,
    );
  } else {
    sql(
      `INSERT INTO ${table} (id, data, position, revision, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)`,
    ).run(id, json, next('position'), next('revision'), now, now);
    sql('DELETE FROM deleted_records WHERE collection = ? AND id = ?').run(collection, id);
  }
  return data;
}

/** Changes some fields of a record and leaves the others as they are. */
export function patch(collection, id, fields) {
  const record = get(collection, id);
  return record ? put(collection, id, { ...record, ...fields }) : null;
}

export function remove(collection, id) {
  const { changes } = sql(`DELETE FROM ${tableOf(collection)} WHERE id = ?`).run(id);
  if (changes) {
    sql('INSERT OR REPLACE INTO deleted_records (collection, id, revision) VALUES (?, ?, ?)').run(
      collection,
      id,
      next('revision'),
    );
  }
  return changes > 0;
}

export function removeAll(collection) {
  sql(`SELECT id FROM ${tableOf(collection)}`)
    .all()
    .forEach((row) => remove(collection, row.id));
}

export const changedSince = (collection, revision) =>
  sql(`SELECT id, data FROM ${tableOf(collection)} WHERE revision > ? ORDER BY position`)
    .all(revision)
    .map((row) => ({ id: row.id, data: read(row) }));

export const deletedSince = (revision) =>
  sql('SELECT collection, id FROM deleted_records WHERE revision > ?').all(revision);

/** Named values as one object: { '/about': {…}, '/contact': {…} } */
export const asMap = (collection) =>
  Object.fromEntries(
    sql(`SELECT id, data FROM ${tableOf(collection)} ORDER BY position`)
      .all()
      .map((row) => [row.id, read(row)]),
  );

export const setting = (name) => get('settings', name);

/** Keeps the newest records of a log and removes the rest. */
export function keepNewest(collection, limit) {
  const table = tableOf(collection);
  sql(
    `DELETE FROM ${table} WHERE position <= (SELECT position FROM ${table} ORDER BY position DESC LIMIT 1 OFFSET ?)`,
  ).run(limit);
}
