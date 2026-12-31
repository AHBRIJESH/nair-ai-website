import { keepNewest, newRecordId, put } from '../db/records';

/** One line in the activity log. The person and the time are always set here, on the server. */
export function logActivity(user, { act, tar = '', mod = '', det = '' }) {
  const id = newRecordId('A');
  put('audit', id, {
    id,
    at: Date.now(),
    u: user ? user.id : '',
    n: user ? user.n : 'System',
    act,
    tar,
    mod,
    det,
  });
  keepNewest('audit', 5000);
}

/** A notification for everyone who can open the area in the link. */
export function notify(text, link = '') {
  const id = newRecordId('N');
  put('notes', id, { id, at: Date.now(), t: text, link });
  keepNewest('notes', 200);
}
