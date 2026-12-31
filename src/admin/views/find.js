import { AREAS } from '@/lib/permissions';
import { find } from '../dom';
import { escapeHtml } from '../format';
import { can } from '../permissions';
import { PAGES, clientOf, sessions } from '../records';
import { actions } from '../registry';
import { encodePath, go } from '../router';
import { app } from '../state';
import { closeModal, modal } from '../ui';
import { SETTING_TABS } from './settings';

function searchEverything(q) {
  q = q.toLowerCase().trim();
  const o = [],
    add = (t, s, p, m) =>
      can(m) && o.length < 14 && (t + ' ' + s).toLowerCase().includes(q) && o.push([t, s, p]);
  AREAS.forEach((m) => add(m[1], m[3] || 'General', m[0], m[0]));
  if (q) {
    app.db.leads.forEach((l) => add(l.n, 'Follow-up, ' + l.co, 'crm/' + l.id, 'crm'));
    app.db.clients.forEach((c) => add(c.n, 'Client', 'clients/' + c.id, 'clients'));
    app.db.invoices.forEach((i) => add(i.no, 'Invoice, ' + clientOf(i.cl).n, 'invoices/' + i.id, 'invoices'));
    app.db.posts.forEach((p) => add(p.t, 'Article', 'journal/' + p.id, 'journal'));
    PAGES.forEach((p) => add(p[1], 'Website page ' + p[0], 'pages/' + encodePath(p[0]), 'pages'));
    app.db.users.forEach((u) => add(u.n, 'User', 'users/' + u.id, 'users'));
    SETTING_TABS.forEach((s) => add(s[1], 'Settings', 'settings/' + s[0], 'settings'));
    if (q.length > 4)
      sessions().forEach((s) => add(s.id, 'Visit from ' + s.c[0], 'sessions/' + s.id, 'sessions'));
  }
  return o;
}

actions.pal = () => {
  modal(
    'Search',
    '<input type="search" class="pal" placeholder="Type a name, a page or an invoice" aria-label="Search everything"><div class="plr"></div>',
    null,
    '',
  );
  const i = find('.pal'),
    r = find('.plr');
  let k = 0,
    L = [];
  const d = () => {
    L = searchEverything(i.value);
    r.innerHTML =
      L.map(
        (x, j) =>
          `<a data-a="palgo" data-v="${escapeHtml(x[2])}" href="#/${escapeHtml(x[2])}" class="${j === k ? 'on' : ''}"><b>${escapeHtml(x[0])}</b><span>${escapeHtml(x[1])}</span></a>`,
      ).join('') || '<p class="empty">Nothing matches that.</p>';
  };
  i.oninput = () => {
    k = 0;
    d();
  };
  i.onkeydown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      k = Math.max(0, Math.min(L.length - 1, k + (e.key === 'ArrowDown' ? 1 : -1)));
      d();
      e.preventDefault();
    }
    if (e.key === 'Enter' && L[k]) actions.palgo(L[k][2]);
  };
  d();
};

actions.palgo = (p) => {
  closeModal();
  go(p, 'push');
};
