/** Copies the database into DATA_DIR/backups. It is safe to run while the website is open. */
import fs from 'node:fs';
import path from 'node:path';
import { dataDir, openDatabase } from './open-database.mjs';

const folder = path.join(dataDir, 'backups');
fs.mkdirSync(folder, { recursive: true });
const file = path.join(folder, `nair-${new Date().toISOString().slice(0, 10)}.db`);
await openDatabase().backup(file + '.part');
fs.renameSync(file + '.part', file);
console.log(`Saved ${file}`);
