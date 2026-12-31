import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';

export const dataDir = path.resolve(process.env.DATA_DIR || 'data');

export function openDatabase() {
  const file = path.join(dataDir, 'nair.db');
  if (!fs.existsSync(file)) {
    console.error(`There is no database at ${file}. Start the website once first.`);
    process.exit(1);
  }
  const db = new Database(file, { timeout: 5000 });
  db.pragma('foreign_keys = ON');
  return db;
}
