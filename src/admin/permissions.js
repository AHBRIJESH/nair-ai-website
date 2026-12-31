/* What the signed-in person may do. */
import { app } from './state';
import { toast } from './ui';

export const role = (u) => app.db.roles.find((r) => r.id === u.role) || app.db.roles[0];
export const levelIn = (m, u = app.user) =>
  !u ? 0 : u.role === 'owner' ? 3 : u.p && u.p[m] != null ? u.p[m] : role(u).p[m] || 0;
export const can = (m, l = 1) => levelIn(m) >= l;
export const need = (m, l = 2) =>
  can(m, l) || (toast('Your role does not allow this. Ask an administrator.', 'bad'), false);

export const pictureOf = (i) => {
  const m = app.db.media.find((x) => x.id === i);
  return m ? m.src : i || '';
};
