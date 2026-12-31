/* Moving between the areas of the panel. */
import { AREA_NAMES } from '@/lib/permissions';
import { find } from './dom';
import { escapeHtml } from './format';
import { pageName } from './records';
import { render } from './shell';
import { app } from './state';
import { closeModal } from './ui';
import { TOURS } from './views/help';
import { SETTING_TABS } from './views/settings';

export const names = {};
export const path = () => decodeURIComponent(location.hash.replace(/^#\/?/, '')) || 'home';

export function go(p, push) {
  const md = find('.mod');
  if (md && !md.hidden) {
    app.focusBeforeModal = null;
    closeModal();
  }
  if (push !== 'keep') {
    const cur = app.route.join('/');
    if (push === 'push' && cur && cur !== 'home' && cur !== p)
      app.trail = [...app.trail.filter((t) => t !== p && t !== cur), cur].slice(-4);
    else if (push !== 'push') app.trail = [];
  }
  if (path() === p) render();
  else {
    go.k = 1;
    location.hash = '/' + p;
  }
}

export const title = (p) => {
  const [a, b] = p.split('/');
  if (names[p]) return names[p];
  if (!b)
    return (
      AREA_NAMES[a] ||
      {
        profile: 'My profile',
        notes: 'Notifications',
        help: 'Help and videos',
      }[a] ||
      a
    );
  const f = (L, k = 'n') => (L.find((x) => x.id === b) || {})[k];
  return (
    (
      {
        crm: () => f(app.db.leads),
        clients: () => f(app.db.clients),
        journal: () => f(app.db.posts, 't'),
        events: () => f(app.db.events, 't'),
        invoices: () => f(app.db.invoices, 'no'),
        proposals: () => f(app.db.props, 't'),
        users: () => (b === 'roles' ? 'Roles' : f(app.db.users)),
        sessions: () => b,
        urls: () => pageName(decodePath(b)),
        pages: () => pageName(decodePath(b)),
        seo: () => pageName(decodePath(b)),
        settings: () => (SETTING_TABS.find((s) => s[0] === b) || [])[1],
        news: () =>
          ({
            subs: 'Subscribers',
            mails: 'Email templates',
            out: 'Outbox',
            send: 'Campaigns',
          })[b],
        nair: () =>
          ({
            talks: 'Conversations',
            answers: 'Answers',
            miss: 'Unanswered',
          })[b],
        consent: () =>
          ({
            log: 'Cookie choices',
            data: 'Data requests',
          })[b],
        audit: () =>
          ({
            all: 'Actions',
            logins: 'Sign-ins',
          })[b],
        help: () => (TOURS.find((t) => t.id === b) || {}).n,
      }[a] || (() => b)
    )() || b
  );
};

export const encodePath = (p) => p.replace(/\//g, '~') || '~';
export const decodePath = (p) => p.replace(/~/g, '/');

export function breadcrumbs() {
  const c = app.route.join('/');
  const L = ['home', ...app.trail.filter((t) => t !== 'home')];
  if (app.route[1] && !L.includes(app.route[0])) L.push(app.route[0]);
  if (c !== 'home') L.push(c);
  return `<nav class="crumb" aria-label="Breadcrumb">${L.map((p, i) => (i === L.length - 1 ? `<span aria-current="page">${escapeHtml(p === 'home' ? 'Home' : title(p))}</span>` : `<a data-a="crumb" data-v="${escapeHtml(p)}" href="#/${escapeHtml(p)}">${p === 'home' ? 'Home' : escapeHtml(title(p))}</a>`)).join('<i>/</i>')}</nav>`;
}
