import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { sql } from '../db';
import { HttpError } from '../http';

const scrypt = promisify(scryptCallback);
const OPTIONS = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const LENGTH = 64;
export const MIN_PASSWORD = 10;

async function hash(password) {
  const salt = randomBytes(16);
  const key = await scrypt(password.normalize('NFKC'), salt, LENGTH, OPTIONS);
  return `scrypt$${salt.toString('base64')}$${key.toString('base64')}`;
}

async function matches(password, saved) {
  const [, salt, key] = saved.split('$');
  const given = await scrypt(password.normalize('NFKC'), Buffer.from(salt, 'base64'), LENGTH, OPTIONS);
  return timingSafeEqual(given, Buffer.from(key, 'base64'));
}

export function checkNewPassword(password, user) {
  if (typeof password !== 'string' || password.length < MIN_PASSWORD) {
    throw new HttpError(400, `Please choose a password with at least ${MIN_PASSWORD} characters.`);
  }
  if (password.length > 200) throw new HttpError(400, 'This password is too long.');
  const easy = [user.em, user.em.split('@')[0], user.n, 'password', 'nair.ai', '1234567890'].filter(
    (word) => word.length > 3,
  );
  const lower = password.toLowerCase();
  if (easy.some((word) => lower === word.toLowerCase()) || new Set(lower).size < 4) {
    throw new HttpError(400, 'This password is easy to guess. Please choose another one.');
  }
}

export async function setPassword(userId, password) {
  sql('INSERT OR REPLACE INTO credentials (user_id, password_hash, updated_at) VALUES (?, ?, ?)').run(
    userId,
    await hash(password),
    Date.now(),
  );
}

let decoy;
/** Takes the same time for an unknown person, so nobody can find out which addresses have an account. */
export async function isPasswordRight(userId, password) {
  const row = userId && sql('SELECT password_hash FROM credentials WHERE user_id = ?').get(userId);
  decoy ??= await hash(randomBytes(12).toString('hex'));
  const isRight = await matches(String(password || '').slice(0, 200), row ? row.password_hash : decoy);
  return !!row && isRight;
}
