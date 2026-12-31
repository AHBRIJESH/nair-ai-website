import { inviteUser } from '../auth/sign-in';
import { findBy, get, newRecordId, put } from '../db/records';
import { HttpError } from '../http';
import { logActivity } from '../services/activity';
import { requireEmail, requireLine } from '../validate';
import { EDIT } from './rules';

export async function addUser(access, input) {
  access.need('users', EDIT);
  const name = requireLine(input.name, 'Please enter a name and a valid email', 120);
  const email = requireEmail(input.email);
  const role = get('roles', String(input.role));
  if (!role || role.id === 'owner') throw new HttpError(400, 'Please choose a role.');
  if (findBy('users', 'em', email).length) throw new HttpError(409, 'This email already has an account');
  if (
    access.user.role !== 'owner' &&
    Object.entries(role.p).some(([area, level]) => level > access.level(area))
  ) {
    throw new HttpError(403, 'You cannot give a permission that you do not have.');
  }
  const id = newRecordId('U');
  const user = put('users', id, { id, n: name, em: email, role: role.id, ti: '', st: 'Active' });
  logActivity(access.user, { act: 'Added a user', tar: name, mod: 'users', det: role.n });
  return { id, ...(await inviteUser(user, access.user)) };
}

export async function sendNewLink(access, id) {
  access.need('users', 3);
  const user = get('users', id);
  if (!user || (user.role === 'owner' && access.user.role !== 'owner'))
    throw new HttpError(404, 'This user was removed.');
  logActivity(access.user, { act: 'Sent a password link', tar: user.n, mod: 'users' });
  return inviteUser(user, access.user);
}
