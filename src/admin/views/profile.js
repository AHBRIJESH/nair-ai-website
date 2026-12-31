import { api } from '../api';
import { escapeHtml, formatDateTime, timeAgo } from '../format';
import { can } from '../permissions';
import { actions, views } from '../registry';
import { badge, shell } from '../shell';
import { app } from '../state';
import { save } from '../store';
import { avatar, box, button, field, head, table, toast } from '../ui';
import { pickImg } from '../uploads';

views.profile = () =>
  head('My profile', '', button('Sign out', 'out', '', '', 'out')) +
  `<div class="g2">${box(
    'About you',
    `<div class="who">${avatar(app.user, 72)}<div class="row">${button('Upload a photo', 'uph', '', 'sm')}${app.user.img ? button('Remove', 'uphx', '', 'sm') : ''}</div></div><form data-form="me">${field('Name', 'n', app.user.n)}${field(
      'Email',
      'em',
      app.user.em,
      {
        x: can('users', 2) ? '' : 'disabled',
      },
    )}${field('Job title', 'ti', app.user.ti || '')}<button class="b pri" type="submit">Save profile</button></form>`,
  )}${box(
    'Password',
    `<form data-form="pass">${field('Your password now', 'current', '', {
      type: 'password',
      x: 'autocomplete="current-password"',
    })}${field('New password', 'password', '', {
      type: 'password',
      x: 'autocomplete="new-password"',
      help: 'At least 10 characters.',
    })}<button class="b pri" type="submit">Change password</button></form>`,
  )}${box(
    'Your last sign-ins',
    table(
      ['Signed in', 'Signed out', 'Device'],
      app.db.logins
        .filter((l) => l.u === app.user.id)
        .slice(0, 8)
        .map((l) => ({
          c: [formatDateTime(l.in), l.out ? formatDateTime(l.out) : 'Now', escapeHtml(l.dev)],
        })),
    ),
  )}</div>`;

actions.uph = () =>
  pickImg((s) => {
    app.user.img = s;
    save();
    shell();
    toast('Photo updated');
  }, 240);

actions.uphx = () => {
  app.user.img = '';
  save();
  shell();
};

views.notes = () => {
  const L = app.db.notes;
  setTimeout(() => {
    if (!L.some((n) => !n.read)) return;
    L.forEach((n) => (n.read = 1));
    badge();
    api('/api/admin/notes', {
      method: 'POST',
    }).catch(() => {});
  }, 900);
  return (
    head('Notifications', '') +
    box(
      '',
      `<ul class="todo">${L.map((n) => `<li ${n.link ? `data-a="go" data-v="${escapeHtml(n.link)}" class="cl" tabindex="0"` : ''}><i class="${n.read ? '' : 'blue'}"></i><span><b>${escapeHtml(n.t)}</b>${timeAgo(n.at)}</span></li>`).join('') || '<li>Nothing new.</li>'}</ul>`,
    )
  );
};
