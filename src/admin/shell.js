/* The frame around every view: menu, search and account. */
import { AREAS, AREA_NAMES } from '@/lib/permissions';
import { find, findAll } from './dom';
import { forgetTyping } from './events';
import { escapeHtml } from './format';
import { icon } from './icons';
import { can, role } from './permissions';
import { sessions } from './records';
import { actions, views } from './registry';
import { breadcrumbs, decodePath, go, path, title } from './router';
import { brandLogo, login } from './sign-in';
import { app } from './state';
import { avatar, button, closeModal, head } from './ui';
import { isHere } from './views/assistant';
import { pendingApprovals } from './views/dashboard';
import { mountEditor } from './views/pages';
import { moveLead } from './views/sales';
import { missingView, replay } from './views/visits';

export const badge = () => {
  const n = app.db.notes.filter((x) => !x.read).length,
    b = find('.bell em');
  if (b) {
    b.textContent = n;
    b.hidden = !n;
  }
  const w = find('.wtg');
  if (w) {
    const L = can('nair', 2) ? app.db.talks.filter((t) => t.h === 'wait' && isHere(t)) : [];
    const s = L.map((t) => t.id).join();
    if (w.dataset.s !== s) {
      w.dataset.s = s;
      w.hidden = !L.length;
      w.innerHTML = L.length
        ? `<span><b>${escapeHtml(/^S-|^Visitor|^$/.test(L[0].who || '') ? 'A visitor' : L[0].who)}</b> is waiting to talk with a person.${L.length > 1 ? ' ' + (L.length - 1) + ' more waiting.' : ''}</span>` +
          button('Join the chat', 'hjn', L[0].id, 'sm')
        : '';
    }
    document.title = (L.length ? '(' + L.length + ') ' : '') + 'NAIR.AI admin';
  }
};

actions.hjn = (id) => {
  app.view.tk = id;
  app.route[0] === 'nair' || go('nair/talks');
  actions.hjoin(id);
};

export function shell() {
  let g = '-';
  const cn_ = {
    approve: pendingApprovals().length,
    crm: app.db.leads.filter((l) => l.st === 'New').length,
    nair: app.db.talks.filter((t) => t.open).length,
  };
  app.root.innerHTML = `<div class="ad"><a class="skip" href="#main" data-a="skip">Skip to content</a><aside class="side"><a class="lo" data-a="go" data-v="home" href="#/home" aria-label="Dashboard">${brandLogo()}</a><nav aria-label="Main">${AREAS.filter(
    (m) => can(m[0]),
  )
    .map((m) => {
      const s = m[3] !== g && m[3] ? `<h2>${m[3]}</h2>` : '';
      g = m[3];
      return (
        s +
        `<a data-a="go" data-v="${m[0]}" data-m="${m[0]}" href="#/${m[0]}">${icon(m[2], 19)}<span>${m[1]}</span>${cn_[m[0]] ? `<em>${cn_[m[0]]}</em>` : ''}</a>`
      );
    })
    .join(
      '',
    )}<a class="hlp" data-a="go" data-v="help" data-m="help" href="#/help">${icon('play', 19)}<span>Help and videos</span></a></nav></aside><div class="sbg" data-a="menu"></div><div class="rt"><header class="top"><button type="button" class="ib mn" data-a="menu" aria-label="Menu">${icon('menu')}</button><div class="cr"></div><button type="button" class="sr" data-a="pal">${icon('search', 18)}<span>Search</span><kbd>Ctrl K</kbd></button><button type="button" class="b sm tour" data-a="tours">${icon('play', 15)}Take a tour</button>${`<a class="ib" href="/" target="_blank" rel="noopener" aria-label="Open the website" title="Open the website">${icon('ext')}</a>`}<a class="ib bell" data-a="go" data-v="notes" href="#/notes" aria-label="Notifications">${icon('bell')}<em hidden></em></a><div class="usr"><button type="button" data-a="um" aria-haspopup="true" aria-expanded="false">${avatar(app.user)}<span><b>${escapeHtml(app.user.n)}</b><small>${escapeHtml(role(app.user).n)}</small></span>${icon('down', 16)}</button><div class="um" hidden>${[['profile', 'My profile', 'people'], ['notes', 'Notifications', 'bell'], ['help', 'Help and videos', 'play'], ...(can('settings') ? [['settings', 'Settings', 'gear']] : []), ...(can('users') ? [['users', 'Users and roles', 'lock']] : []), ...(can('audit') ? [['audit/logins', 'Sign-in history', 'clock']] : [])].map((x) => `<a data-a="go" data-v="${x[0]}" href="#/${x[0]}">${icon(x[2], 18)}${x[1]}</a>`).join('')}<button type="button" data-a="out">${icon('out', 18)}Sign out</button></div></div></header>${app.realUser ? `<div class="asb">You are looking at the panel as <b>${escapeHtml(app.user.n)}</b>.${button('Back to my view', 'uback', '', 'sm')}</div>` : ''}<div class="asb wtg" role="status" hidden></div><main id="main" tabindex="-1"></main></div><div class="mod" hidden></div><div class="tr" hidden></div><div class="toast" role="status" aria-live="polite"></div></div>`;
  badge();
  if (app.route.length) render();
}

actions.menu = () => find('.ad').classList.toggle('mo');

actions.um = () => {
  const u = find('.um'),
    b = find('[data-a=um]');
  u.hidden = !u.hidden;
  b.setAttribute('aria-expanded', !u.hidden);
};

actions.skip = () => find('main').focus();
actions.mx = closeModal;

actions.mok = () => {
  if (app.onModalOk && app.onModalOk() !== false) closeModal();
};

actions.go = (v) => v && go(v);
actions.push = (v) => go(v, 'push');

actions.crumb = (v) => {
  const i = app.trail.indexOf(v);
  if (i >= 0) {
    app.trail = app.trail.slice(0, i);
    go(v, 'keep');
  } else {
    app.trail = [];
    go(v);
  }
};

export function render() {
  if (!app.user) return login();
  if (!find('main#main')) return shell();
  app.timers.splice(0).forEach((f) => f());
  app.chartData = {};
  if (!app.route.length) app.route = path().split('/');
  const [a, ...b] = app.route,
    m = find('main'),
    f = document.activeElement,
    fid = f && app.root.contains(f) && f.id,
    sel = fid && f.selectionStart,
    open_ = ['profile', 'notes', 'help'].includes(a);
  m.className = a === 'pages' && b[0] && !b[0].startsWith('x:') ? 'wide' : '';
  forgetTyping();
  m.innerHTML = !views[a]
    ? missingView('This page does not exist.', 'home')
    : !open_ && !can(a)
      ? head(
          'You cannot open this area',
          'Your role does not include ' +
            escapeHtml(AREA_NAMES[a] || a) +
            '. Ask an administrator if you need it.',
        ) + button('Back to the dashboard', 'go', 'home', 'pri')
      : views[a](...b);
  if (!can('home') && a === 'home')
    m.innerHTML = head('Welcome, ' + escapeHtml(app.user.n), 'Choose an area on the left.');
  find('.cr').innerHTML = breadcrumbs();
  findAll('.side a[data-m]').forEach((x) => {
    const o = x.dataset.m === a;
    x.classList.toggle('on', o);
    o ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current');
  });
  {
    const n = find('.side nav a.on:not(.hlp)'),
      d = find('.side');
    if (n) {
      const t = n.offsetTop,
        h = d.clientHeight;
      if (t < d.scrollTop + 80 || t + 110 > d.scrollTop + h) d.scrollTop = Math.max(0, t - h / 2);
    }
  }
  find('.ad').classList.remove('mo');
  find('.um').hidden = true;
  if (fid) {
    const n = find('#' + fid);
    if (n) {
      n.focus();
      try {
        n.setSelectionRange(sel, sel);
      } catch (e) {}
    }
  }
  const k = app.route.join('/');
  if (render.k !== k) {
    render.k = k;
    scrollTo(0, 0);
    document.title = title(k) + ' | NAIR.AI admin';
  }
  if (a === 'sessions' && b[0] && can(a)) {
    const s = sessions().find((x) => x.id === b[0]);
    s && replay(s);
  }
  if (m.className === 'wide' && can('pages')) mountEditor(decodePath(b[0]));
  drag();
}

function drag() {
  findAll('.kc[draggable=true]').forEach((c) => {
    c.ondragstart = (e) => {
      e.dataTransfer.setData('text', c.dataset.id);
      c.classList.add('dr');
    };
    c.ondragend = () => c.classList.remove('dr');
  });
  findAll('[data-drop]').forEach((d) => {
    d.ondragover = (e) => {
      e.preventDefault();
      d.classList.add('ov');
    };
    d.ondragleave = () => d.classList.remove('ov');
    d.ondrop = (e) => {
      e.preventDefault();
      const l = app.db.leads.find((x) => x.id === e.dataTransfer.getData('text'));
      if (l) {
        moveLead(l, d.dataset.drop);
        render();
      }
    };
  });
}
