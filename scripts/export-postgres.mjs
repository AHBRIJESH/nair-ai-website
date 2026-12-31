/**
 * Writes the whole database as SQL for PostgreSQL, for a later move:
 *   npm run export-postgres > nair.sql
 *   psql "$DATABASE_URL" -f nair.sql
 */
import { openDatabase } from './open-database.mjs';

const db = openDatabase();
const TYPES = { INTEGER: 'BIGINT', TEXT: 'TEXT' };
const quote = (value) =>
  value === null
    ? 'NULL'
    : typeof value === 'number'
      ? String(value)
      : `'${String(value).replaceAll("'", "''").replaceAll('\u0000', '')}'`;

const tables = db
  .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name")
  .all()
  .map((row) => row.name);

console.log('BEGIN;');
for (const table of tables) {
  const columns = db.pragma(`table_info(${table})`);
  const lines = columns.map((column) => {
    const type = column.name === 'data' ? 'JSONB' : TYPES[column.type];
    return `  ${column.name} ${type}${column.notnull ? ' NOT NULL' : ''}`;
  });
  const keys = columns.filter((column) => column.pk).sort((a, b) => a.pk - b.pk);
  if (keys.length) lines.push(`  PRIMARY KEY (${keys.map((column) => column.name).join(', ')})`);
  console.log(`\nCREATE TABLE ${table} (\n${lines.join(',\n')}\n);`);
  const names = columns.map((column) => column.name);
  for (const row of db.prepare(`SELECT * FROM ${table}`).iterate()) {
    console.log(
      `INSERT INTO ${table} (${names.join(', ')}) VALUES (${names.map((name) => quote(row[name])).join(', ')});`,
    );
  }
}
console.log('\nCOMMIT;');
