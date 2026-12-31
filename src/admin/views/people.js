import { AREAS, AREA_NAMES, LEVELS, permissionsFrom } from '@/lib/permissions';
import { api } from '../api';
import { moveToBin } from '../bin';
import { escapeHtml, formatDateTime, formatDuration, formatTime, newId, timeAgo } from '../format';
import { can, levelIn, need, role } from '../permissions';
import { userOf } from '../records';
import { actions, views } from '../registry';
import { go } from '../router';
import { render, shell } from '../shell';
import { app } from '../state';
import { log, refresh, save } from '../store';
import {
  ask,
  avatar,
  box,
  button,
  closeModal,
  field,
  head,
  modal,
  modalValues,
  statusTag,
  table,
  tabs,
  toast,
} from '../ui';
import { missingView } from './visits';

views.users = (id) => {
  if (id === 'roles') return roles();
  const ed = can('users', 2);
  const h = (t) =>
    tabs(
      [
        ['list', 'People'],
        ['roles', 'Roles'],
      ],
      t,
      'users',
    );
  if (id && id !== 'list') return userView(id);
  return (
    head(
      'Users and roles',
      'Who can sign in, and what each person can open.',
      ed ? button('Add a user', 'uadd', '', 'pri', 'plus') : '',
    ) +
    h('list') +
    box(
      '',
      table(
        ['Person', 'Role', 'Can open', 'Last sign-in', 'Status'],
        app.db.users.map((u) => {
          const l = app.db.logins.find((x) => x.u === u.id && x.ok),
            n = AREAS.filter((m) => levelIn(m[0], u)).length;
          return {
            p: 'users/' + u.id,
            c: [
              `<span class="who">${avatar(u)}<span><b>${escapeHtml(u.n)}</b><small>${escapeHtml(u.em)}</small></span></span>`,
              escapeHtml(role(u).n),
              n + ' of ' + AREAS.length + ' areas',
              l ? timeAgo(l.in) : 'Never',
              statusTag(u.st),
            ],
          };
        }),
      ),
    )
  );
};

const permissionTable = (get, name, lock) => {
  let g = '';
  return `<div class="tw"><table class="pm"><thead><tr><th>Area</th>${LEVELS.map((l) => `<th>${l}</th>`).join('')}</tr></thead><tbody>${AREAS.map(
    (m) => {
      const v = get(m[0]),
        s = m[3] !== g ? `<tr class="gr"><td colspan="5">${m[3] || 'General'}</td></tr>` : '';
      g = m[3];
      return (
        s +
        `<tr><td>${m[1]}</td>${LEVELS.map((l, i) => `<td><input type="radio" name="${name}-${m[0]}" data-pm="${m[0]}|${i}" ${v === i ? 'checked' : ''} ${lock ? 'disabled' : ''} aria-label="${m[1]}: ${l}"></td>`).join('')}</tr>`
      );
    },
  ).join('')}</tbody></table></div>`;
};

function userView(id) {
  const u = userOf(id);
  if (!u) return missingView('This user was removed.', 'users');
  const own = u.role === 'owner',
    ed = can('users', 2) && (!own || app.user.id === u.id),
    L = app.db.logins.filter((l) => l.u === id).slice(0, 12),
    A = app.db.audit.filter((a) => a.u === id).slice(0, 12);
  return (
    head(
      escapeHtml(u.n),
      `${statusTag(u.st)} ${escapeHtml(role(u).n)}, ${escapeHtml(u.em)}`,
      can('users', 3) && !own
        ? button('See the panel as ' + escapeHtml(u.n.split(' ')[0]), 'uas', id) +
            button('Send a password link', 'ulink', id) +
            button(u.st === 'Active' ? 'Suspend' : 'Reactivate', 'ususp', id) +
            button('Delete', 'udel', id)
        : '',
    ) +
    `<div class="g21">${box('What this person can open', own ? '<p class="mut">The owner can always open and change everything.</p>' + permissionTable((m) => 3, 'u', 1) : `<p class="mut">Starts from the role “${escapeHtml(role(u).n)}”. Change any line to make an exception for this person only.${u.p && Object.keys(u.p).length ? ' ' + button('Remove exceptions', 'uclr', id, 'sm') : ''}</p>` + permissionTable((m) => levelIn(m, u), 'u', !ed))}<div>${box(
      'Details',
      `<form data-form="user" data-id="${id}">${field('Name', 'n', u.n)}${field('Email', 'em', u.em)}${field('Job title', 'ti', u.ti || '')}${
        own
          ? ''
          : field('Role', 'role', u.role, {
              opts: app.db.roles.filter((r) => r.id !== 'owner').map((r) => [r.id, r.n]),
            })
      }${ed ? '<button class="b pri" type="submit">Save details</button>' : ''}</form>`,
    )}${box('Sign-in history', `<ul class="act pad">${L.map((l) => `<li><span><b>${formatDateTime(l.in)}</b><br>${l.out ? 'Signed out ' + formatTime(l.out) + ', stayed ' + formatDuration((l.out - l.in) / 1e3) : 'Still signed in'}<small>${escapeHtml(l.dev)}</small></span></li>`).join('') || '<li>Never signed in</li>'}</ul>`)}</div></div>${box(
      'What they did',
      table(
        ['Action', 'On', 'Area', 'When'],
        A.map((a) => ({
          c: [
            escapeHtml(a.act),
            `<b>${escapeHtml(a.tar)}</b>`,
            escapeHtml(AREA_NAMES[a.mod] || a.mod),
            timeAgo(a.at),
          ],
        })),
      ),
    )}`
  );
}

actions.uadd = () =>
  need('users') &&
  modal(
    'Add a user',
    field('Name', 'n', '') +
      field('Email', 'em', '', {
        type: 'email',
      }) +
      field('Role', 'role', 'editor', {
        opts: app.db.roles.filter((r) => r.id !== 'owner').map((r) => [r.id, r.n + ': ' + r.d]),
      }) +
      '<p>They receive an email with a link to choose their own password.</p>',
    () => {
      const v = modalValues();
      api('/api/admin/users', {
        method: 'POST',
        json: {
          name: v.n,
          email: v.em,
          role: v.role,
        },
      })
        .then(async (r) => {
          await refresh();
          closeModal();
          go('users/' + r.id, 'push');
          showLink(r, v.n);
        })
        .catch((error) => toast(error.message, 'bad'));
      return false;
    },
    'Add',
  );

const showLink = (r, name) =>
  r.sent
    ? toast('An email with a link is on its way to ' + name)
    : modal(
        'Give this link to ' + name,
        `<p>The mail server is not connected yet, so please pass this link on yourself. It works once, for 3 days.</p><textarea rows="4" readonly>${escapeHtml(r.link)}</textarea>`,
        null,
        '',
      );

actions.ulink = (id) => {
  if (!need('users', 3)) return;
  api('/api/admin/users', {
    method: 'POST',
    json: {
      id,
    },
  })
    .then((r) => showLink(r, userOf(id).n))
    .catch((error) => toast(error.message, 'bad'));
};

actions.ususp = (id) => {
  if (!need('users', 3)) return;
  const u = userOf(id);
  u.st = u.st === 'Active' ? 'Suspended' : 'Active';
  log(u.st === 'Active' ? 'Reactivated a user' : 'Suspended a user', u.n, 'users');
  save();
  render();
};

actions.udel = (id) =>
  ask(
    'Delete this user?',
    'They can no longer sign in. Their past actions stay in the activity log.',
    () => {
      const i = app.db.users.findIndex((x) => x.id === id);
      moveToBin('users', i, app.db.users[i].n);
      go('users');
    },
    'Delete',
  );

actions.uclr = (id) => {
  const u = userOf(id);
  u.p = {};
  log('Removed exceptions', u.n, 'users');
  save();
  render();
};

actions.uas = (id) => {
  if (!need('users', 3)) return;
  app.realUser = app.user;
  app.user = userOf(id);
  log('Looked at the panel as ' + app.user.n, app.realUser.n, 'users');
  save();
  app.route = ['home'];
  app.trail = [];
  go.k = 1;
  location.hash = '/home';
  shell();
  toast('You now see what ' + app.user.n + ' sees');
};

actions.uback = () => {
  app.user = app.realUser;
  app.realUser = null;
  app.route = ['users'];
  app.trail = [];
  go.k = 1;
  location.hash = '/users';
  shell();
};

function roles() {
  const ed = can('users', 3),
    r = app.db.roles.find((x) => x.id === app.view.rl) || app.db.roles[1];
  return (
    head(
      'Users and roles',
      'A role is a set of permissions you can give to many people.',
      ed ? button('New role', 'radd', '', 'pri', 'plus') : '',
    ) +
    tabs(
      [
        ['list', 'People'],
        ['roles', 'Roles'],
      ],
      'roles',
      'users',
    ) +
    `<div class="ib2"><div class="ibl">${app.db.roles.map((x) => `<button type="button" data-a="rl" data-v="${x.id}" aria-pressed="${x === r}"><b>${escapeHtml(x.n)}</b><span>${escapeHtml(x.d)}</span><small>${((n) => n + (n === 1 ? ' person' : ' people'))(app.db.users.filter((u) => u.role === x.id).length)}</small></button>`).join('')}</div><section class="box"><header><h2>${escapeHtml(r.n)}</h2>${r.own && ed ? button('Delete role', 'rdel', r.id, 'sm') : ''}</header>${permissionTable((m) => (r.lock ? 3 : r.p[m] || 0), 'r', r.lock || !ed)}</section></div>`
  );
}

actions.rl = (v) => {
  app.view.rl = v;
  render();
};

actions.radd = () =>
  modal(
    'New role',
    field('Name', 'n', '') + field('What this role is for', 'd', ''),
    () => {
      const v = modalValues();
      if (!v.n.trim()) return (toast('Please enter a name', 'bad'), false);
      const r = {
        id: newId('r'),
        n: v.n,
        d: v.d || 'Custom role',
        p: permissionsFrom((m) => (m === 'home' ? 1 : 0)),
        own: 1,
      };
      app.db.roles.push(r);
      app.view.rl = r.id;
      log('Added a role', r.n, 'users');
      save();
      render();
      return true;
    },
    'Create',
  );

actions.rdel = (id) => {
  if (app.db.users.some((u) => u.role === id)) return toast('Move its people to another role first', 'bad');
  app.db.roles = app.db.roles.filter((r) => r.id !== id);
  log('Deleted a role', id, 'users');
  save();
  render();
};
