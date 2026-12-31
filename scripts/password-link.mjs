/**
 * Creates a link where a person can choose a new password. Use it when nobody can sign in.
 *
 *   npm run password-link -- info@nair.ai
 *   npm run password-link -- info@nair.ai --codes-off   also turns off the code after the password
 */
import { createHash, randomBytes } from 'node:crypto';
import { openDatabase } from './open-database.mjs';

const [email, option] = process.argv.slice(2);
if (!email) {
  console.error('Please add an email address: npm run password-link -- info@nair.ai');
  process.exit(1);
}

const db = openDatabase();
const user = db.prepare("SELECT id FROM users WHERE lower(json_extract(data, '$.em')) = lower(?)").get(email);
if (!user) {
  console.error(`Nobody has an account with the email ${email}.`);
  process.exit(1);
}

const token = randomBytes(32).toString('base64url');
const hash = createHash('sha256').update(token).digest('hex');
const anHour = 60 * 60 * 1000;
db.prepare('DELETE FROM password_links WHERE user_id = ?').run(user.id);
db.prepare('INSERT INTO password_links (token_hash, user_id, expires_at) VALUES (?, ?, ?)').run(
  hash,
  user.id,
  Date.now() + anHour,
);
if (option === '--codes-off') {
  db.prepare("UPDATE settings SET data = json_set(data, '$.two', json('false')) WHERE id = 'sec'").run();
  console.log('Codes after the password are off. Turn them on again under Settings, Security.');
}
const site = (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, '');
console.log(`This link works once, for one hour:\n${site}/admin?link=${token}`);
