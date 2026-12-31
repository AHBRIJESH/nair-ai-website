import { createHash, randomInt } from 'node:crypto';
import { cookies } from 'next/headers';
import { config, isSecureSite } from '../config';
import { sql } from '../db';
import { findBy, get, newRecordId, put, setting } from '../db/records';
import { HttpError } from '../http';
import { cleanLine } from '../validate';
import { logActivity } from '../services/activity';
import { isMailReady, sendMail } from '../services/mailer';
import { layout, plainText } from '../services/email-layout';
import { checkNewPassword, isPasswordRight, setPassword } from './passwords';
import { createToken, deviceName, endSessionsOf, hashToken, startSession } from './sessions';

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const CODE_COOKIE = 'nair_sign_in';
const CODE_TIME = 10 * MINUTE;
const MAX_CODE_TRIES = 5;
const LOCK_TIME = 5 * MINUTE;

const WRONG = 'The email or password is not right. Please try again.';
const codeHash = (token, code) => createHash('sha256').update(`${token}:${code}`).digest('hex');
const cookieOptions = { httpOnly: true, sameSite: 'strict', secure: isSecureSite, path: '/api/auth' };

/** These messages cannot wait in the outbox, so they are sent at once and never stored. */
async function sendNow(to, subject, message) {
  await sendMail({ to, subject, html: layout(message), text: plainText(message) });
}

/* ---------- wrong passwords ---------- */
function checkLock(email) {
  const row = sql('SELECT * FROM failed_sign_ins WHERE email = ?').get(email);
  if (row && row.locked_until > Date.now()) {
    const minutes = Math.ceil((row.locked_until - Date.now()) / MINUTE);
    throw new HttpError(429, `Too many tries. Please wait ${minutes} minute${minutes === 1 ? '' : 's'}.`);
  }
}

function countFailure(email, user, request) {
  const row = sql('SELECT * FROM failed_sign_ins WHERE email = ?').get(email);
  const count = (row ? row.count : 0) + 1;
  const isLocked = count >= Number(setting('sec').fails || 5);
  sql('INSERT OR REPLACE INTO failed_sign_ins (email, count, locked_until) VALUES (?, ?, ?)').run(
    email,
    isLocked ? 0 : count,
    isLocked ? Date.now() + LOCK_TIME : 0,
  );
  const id = newRecordId('I');
  put('logins', id, {
    key: id,
    u: user ? user.id : '',
    em: email,
    in: Date.now(),
    dev: deviceName(request),
    ok: 0,
  });
}

const clearFailures = (email) => sql('DELETE FROM failed_sign_ins WHERE email = ?').run(email);

/* ---------- step one: password ---------- */
export async function signIn(input, request) {
  const email = cleanLine(input.email, 200).toLowerCase();
  checkLock(email);
  const user = findBy('users', 'em', email)[0];
  const isRight = await isPasswordRight(user?.id, input.password);
  if (!isRight) {
    countFailure(email, user, request);
    throw new HttpError(401, WRONG);
  }
  if (user.st !== 'Active') throw new HttpError(403, 'This account is suspended. Ask an administrator.');

  // Codes are sent by email, so this step starts working as soon as the mail server is connected.
  if (setting('sec').two && isMailReady()) {
    await sendCode(user);
    return { step: 'code' };
  }
  clearFailures(email);
  return finish(user, request);
}

async function finish(user, request) {
  await startSession(user, request);
  logActivity(user, { act: 'Signed in', tar: deviceName(request), mod: 'audit' });
  return { step: 'done' };
}

/* ---------- step two: code ---------- */
async function sendCode(user) {
  const token = createToken();
  const code = String(randomInt(0, 1000000)).padStart(6, '0');
  sql('DELETE FROM sign_in_codes WHERE user_id = ?').run(user.id);
  sql(
    'INSERT INTO sign_in_codes (token_hash, user_id, code_hash, tries, expires_at) VALUES (?, ?, ?, 0, ?)',
  ).run(hashToken(token), user.id, codeHash(token, code), Date.now() + CODE_TIME);
  try {
    await sendNow(user.em, `${code} is your NAIR.AI sign-in code`, {
      heading: `Your code is ${code}`,
      body: 'Type it on the sign-in page within 10 minutes.\n\nIf you did not try to sign in, please change your password.',
    });
  } catch (error) {
    console.error('The sign-in code could not be sent:', error);
    throw new HttpError(502, 'We could not send your code by email. Please try again in a moment.');
  }
  (await cookies()).set(CODE_COOKIE, token, { ...cookieOptions, maxAge: CODE_TIME / 1000 });
}

export async function confirmCode(input, request) {
  const jar = await cookies();
  const token = jar.get(CODE_COOKIE)?.value || '';
  const row = sql('SELECT * FROM sign_in_codes WHERE token_hash = ?').get(hashToken(token));
  if (!row || row.expires_at < Date.now())
    throw new HttpError(410, 'This code has expired. Please sign in again.');
  if (row.tries >= MAX_CODE_TRIES) {
    sql('DELETE FROM sign_in_codes WHERE token_hash = ?').run(row.token_hash);
    throw new HttpError(410, 'Too many wrong codes. Please sign in again.');
  }
  if (codeHash(token, cleanLine(input.code, 10)) !== row.code_hash) {
    sql('UPDATE sign_in_codes SET tries = tries + 1 WHERE token_hash = ?').run(row.token_hash);
    throw new HttpError(401, 'That code is not right. Please try again.');
  }
  sql('DELETE FROM sign_in_codes WHERE token_hash = ?').run(row.token_hash);
  jar.set(CODE_COOKIE, '', { ...cookieOptions, maxAge: 0 });
  const user = get('users', row.user_id);
  if (!user || user.st !== 'Active')
    throw new HttpError(403, 'This account is suspended. Ask an administrator.');
  clearFailures(user.em.toLowerCase());
  return finish(user, request);
}

/* ---------- links to choose a password ---------- */
export function createPasswordLink(userId, hours) {
  const token = createToken();
  sql('DELETE FROM password_links WHERE user_id = ?').run(userId);
  sql('INSERT INTO password_links (token_hash, user_id, expires_at) VALUES (?, ?, ?)').run(
    hashToken(token),
    userId,
    Date.now() + hours * HOUR,
  );
  return `${config.siteUrl}/admin?link=${token}`;
}

/** Sends an invitation. Without a mail server, the link is returned so it can be passed on by hand. */
export async function inviteUser(user, invitedBy) {
  const link = createPasswordLink(user.id, 72);
  if (!isMailReady()) return { sent: false, link };
  try {
    await sendNow(user.em, 'Your NAIR.AI admin account', {
      heading: `Welcome, ${user.n.split(' ')[0]}`,
      body: `${invitedBy.n} added you to the NAIR.AI admin panel.\n\nChoose your password with the button below. The link works for 3 days.`,
      buttonText: 'Choose a password',
      buttonLink: link,
    });
    return { sent: true };
  } catch (error) {
    console.error('The invitation could not be sent:', error);
    return { sent: false, link };
  }
}

/** The answer is the same whether or not the address has an account. */
export async function requestReset(input) {
  const user = findBy('users', 'em', cleanLine(input.email, 200))[0];
  if (user && user.st === 'Active' && isMailReady()) {
    const link = createPasswordLink(user.id, 1);
    sendNow(user.em, 'Choose a new NAIR.AI password', {
      heading: 'Choose a new password',
      body: 'Somebody asked for a new password for this account. The link works for one hour.\n\nIf it was not you, please ignore this email. Your password stays the same.',
      buttonText: 'Choose a new password',
      buttonLink: link,
    }).catch((error) => console.error('The reset email could not be sent:', error));
  }
  return { ok: true };
}

export async function choosePassword(input) {
  const hashed = hashToken(input.link || '');
  const row = sql('SELECT * FROM password_links WHERE token_hash = ?').get(hashed);
  const user = row && row.expires_at > Date.now() && get('users', row.user_id);
  if (!user) throw new HttpError(410, 'This link has expired. Please ask for a new one.');
  checkNewPassword(input.password, user);
  await setPassword(user.id, input.password);
  sql('DELETE FROM password_links WHERE user_id = ?').run(user.id);
  clearFailures(user.em.toLowerCase());
  endSessionsOf(user.id);
  logActivity(user, { act: 'Chose a new password', tar: user.n, mod: 'users' });
  return { ok: true, email: user.em };
}

export async function changePassword(user, session, input) {
  if (!(await isPasswordRight(user.id, input.current)))
    throw new HttpError(400, 'Your current password is not right.');
  checkNewPassword(input.password, user);
  await setPassword(user.id, input.password);
  endSessionsOf(user.id, session.token_hash);
  logActivity(user, { act: 'Changed their password', tar: user.n, mod: 'users' });
  return { ok: true };
}
