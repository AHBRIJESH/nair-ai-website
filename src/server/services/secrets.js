import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { config } from '../config';
import { sql } from '../db';

/** The key comes from APP_SECRET. Without it, one is created once and kept beside the database. */
function encryptionKey() {
  let secret = config.secret;
  if (!secret) {
    const file = path.join(config.dataDir, 'secret.key');
    if (!fs.existsSync(file)) fs.writeFileSync(file, randomBytes(32).toString('hex'), { mode: 0o600 });
    secret = fs.readFileSync(file, 'utf8').trim();
  }
  return createHash('sha256').update(secret).digest();
}

export function saveSecret(name, value) {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', encryptionKey(), iv);
  const body = Buffer.concat([cipher.update(value, 'utf8'), cipher.final()]);
  const packed = Buffer.concat([iv, cipher.getAuthTag(), body]).toString('base64');
  sql('INSERT OR REPLACE INTO secrets (name, value) VALUES (?, ?)').run(name, packed);
}

export function readSecret(name) {
  const row = sql('SELECT value FROM secrets WHERE name = ?').get(name);
  if (!row) return '';
  try {
    const packed = Buffer.from(row.value, 'base64');
    const decipher = createDecipheriv('aes-256-gcm', encryptionKey(), packed.subarray(0, 12));
    decipher.setAuthTag(packed.subarray(12, 28));
    return Buffer.concat([decipher.update(packed.subarray(28)), decipher.final()]).toString('utf8');
  } catch {
    console.error(
      `The saved secret "${name}" cannot be read. APP_SECRET may have changed. Please enter it again.`,
    );
    return '';
  }
}

export const hasSecret = (name) => !!sql('SELECT 1 FROM secrets WHERE name = ?').get(name);
