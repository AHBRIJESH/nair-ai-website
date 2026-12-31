import { createHash, randomBytes } from 'node:crypto';
import { cookies } from 'next/headers';
import { isSecureSite } from '../config';
import { sql } from '../db';
import { get, newRecordId, patch, put, setting } from '../db/records';
import { HttpError } from '../http';
import { levelOf } from '@/lib/permissions';

const COOKIE = 'nair_session';
const MINUTE = 60 * 1000;

export const createToken = () => randomBytes(32).toString('base64url');
export const hashToken = (token) => createHash('sha256').update(String(token)).digest('hex');

const cookieOptions = { httpOnly: true, sameSite: 'lax', secure: isSecureSite, path: '/' };

export const deviceName = (request) => {
  const agent = request.headers.get('user-agent') || '';
  const browser = /Edg/.test(agent)
    ? 'Edge'
    : /Firefox/.test(agent)
      ? 'Firefox'
      : /Chrome|CriOS/.test(agent)
        ? 'Chrome'
        : /Safari/.test(agent)
          ? 'Safari'
          : 'Browser';
  const system = /Android/.test(agent)
    ? 'Android'
    : /iPhone|iPad/.test(agent)
      ? 'iPhone'
      : /Mac/.test(agent)
        ? 'Mac'
        : /Windows/.test(agent)
          ? 'Windows'
          : 'computer';
  return `${browser} on ${system}`;
};

export async function startSession(user, request) {
  const token = createToken();
  const signIn = newRecordId('I');
  const now = Date.now();
  put('logins', signIn, { key: signIn, u: user.id, in: now, dev: deviceName(request), ok: 1 });
  sql(
    'INSERT INTO sessions (token_hash, user_id, sign_in_id, created_at, active_at) VALUES (?, ?, ?, ?, ?)',
  ).run(hashToken(token), user.id, signIn, now, now);
  (await cookies()).set(COOKIE, token, cookieOptions);
}

const endSession = (session) => {
  sql('DELETE FROM sessions WHERE token_hash = ?').run(session.token_hash);
  if (session.sign_in_id) patch('logins', session.sign_in_id, { out: Date.now() });
};

export function endSessionsOf(userId, exceptTokenHash = '') {
  sql('SELECT * FROM sessions WHERE user_id = ? AND token_hash <> ?')
    .all(userId, exceptTokenHash)
    .forEach(endSession);
}

async function currentSession() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const session = sql('SELECT * FROM sessions WHERE token_hash = ?').get(hashToken(token));
  if (!session) return null;
  if (Date.now() - session.active_at > Number(setting('sec').idle || 30) * MINUTE) {
    endSession(session);
    return null;
  }
  return session;
}

export async function currentUser() {
  const session = await currentSession();
  const user = session && get('users', session.user_id);
  if (!user || user.st !== 'Active') return null;
  return { user, session };
}

/** Called only when the person really used the panel, not by background checks. */
export const markActive = (session) =>
  sql('UPDATE sessions SET active_at = ? WHERE token_hash = ?').run(Date.now(), session.token_hash);

export async function signOut() {
  const session = await currentSession();
  if (session) endSession(session);
  (await cookies()).set(COOKIE, '', { ...cookieOptions, maxAge: 0 });
  return session;
}

/** The signed-in person, together with a check of what they may do. */
export async function requireUser() {
  const current = await currentUser();
  if (!current) throw new HttpError(401, 'Please sign in again.');
  const { user, session } = current;
  const role = get('roles', user.role);
  const level = (area) => levelOf(user, role, area);
  const need = (area, minimum) => {
    if (level(area) < minimum)
      throw new HttpError(403, 'Your role does not allow this. Ask an administrator.');
  };
  return { user, session, level, need };
}
