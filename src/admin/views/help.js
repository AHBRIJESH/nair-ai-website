import { find, findAll } from '../dom';
import { escapeHtml } from '../format';
import { can } from '../permissions';
import { actions, views } from '../registry';
import { go } from '../router';
import { app } from '../state';
import { save } from '../store';
import { box, button, closeModal, head, modal, pageLink, toast } from '../ui';

export const TOURS = [
  {
    id: 'dash',
    n: 'Dashboard',
    m: 'home',
    d: 'Read the day in one look.',
    s: [
      [
        'home',
        '.kpis',
        'Your four main numbers',
        'The small percentage compares this period with the one before it. Click a number to open its details.',
      ],
      [
        'home',
        '.g21 .box:nth-child(2)',
        'What needs you',
        'Articles, proposals and follow-ups that wait for you. Click one to deal with it.',
      ],
      ['home', '.top .sr', 'Find anything', 'Press Ctrl and K, then type a name, a page or a number.'],
      ['approve', '.box', 'Approvals', 'Everything that waits for a yes, in one list.', 'approve'],
    ],
  },
  {
    id: 'vis',
    n: 'Visitors',
    m: 'sessions',
    d: 'See who is on the website and watch a visit.',
    s: [
      [
        'sessions',
        '.lvg',
        'On the website now',
        'Each person appears here while they browse, if they agreed to it.',
      ],
      [
        'sessions',
        '.box:last-of-type table',
        'Every visit',
        'Click a line to watch the replay and see each step.',
      ],
      [
        'traffic',
        '.box .ch',
        'Traffic',
        'Move over the line to read any day. Change the period at the top right.',
        'traffic',
      ],
      ['urls', '.box table', 'Time on pages', 'See which pages hold attention, and who read them.', 'urls'],
      ['forms', '.g2', 'Forms', 'See how many people finish each form, and where they stop.', 'forms'],
    ],
  },
  {
    id: 'sales',
    n: 'Sales',
    m: 'crm',
    d: 'Follow up a lead, draft a proposal, book a meeting.',
    s: [
      [
        'crm',
        '.kan',
        'Your follow-ups',
        'A visitor appears here when they leave their name. Drag a card to the next stage.',
      ],
      [
        'proposals',
        '.box',
        'Proposals',
        'Written from what the visitor read. A person always approves before it is sent.',
        'proposals',
      ],
      [
        'bookings',
        '.wk',
        'Bookings',
        'Meetings chosen on the website. Click one to confirm or move it.',
        'bookings',
      ],
      [
        'tools',
        '.box',
        'Assessments and savings',
        'What visitors answered, and what they think their time is worth.',
        'tools',
      ],
    ],
  },
  {
    id: 'biz',
    n: 'Business',
    m: 'invoices',
    d: 'Clients, projects and invoices.',
    s: [
      [
        'clients',
        '.box table',
        'Clients',
        'Care plans, renewals and a maintenance log for each client.',
        'clients',
      ],
      ['projects', '.box', 'Projects', 'Tasks, progress and due dates.', 'projects'],
      ['invoices', '.kpis', 'Money', 'What was received, what is waiting and what is late.'],
      ['invoices', '.hd .pri', 'Create an invoice', 'Add items, issue it, then mark it as paid.'],
    ],
  },
  {
    id: 'cont',
    n: 'Content',
    m: 'pages',
    d: 'Change words and pictures, approve articles.',
    s: [
      [
        'pages',
        '.box:last-of-type table',
        'Every page',
        'Open a page, click any words in it and type. Publish when you are ready.',
      ],
      [
        'journal',
        '.box table',
        'Journal',
        'Switch an article on or off. Only approved articles appear on the website.',
        'journal',
      ],
      ['events', '.box', 'Events', 'Add an event and see who reserved a seat.', 'events'],
      ['media', '.mg', 'Media library', 'Every picture in one place. Upload once, use it anywhere.', 'media'],
      ['news', '.tabs', 'Newsletter', 'Subscribers, email templates and campaigns.', 'news'],
      ['site', '.box', 'Site features', 'Switch parts of the website on or off.', 'site'],
      [
        'nair',
        '.tabs',
        'Nair assistant',
        'Read conversations, and answer the questions Nair could not.',
        'nair',
      ],
      ['seo', '.box', 'Search', 'A score for every page, with what to fix first.', 'seo'],
    ],
  },
  {
    id: 'perm',
    n: 'Users and permissions',
    m: 'users',
    d: 'Add a person and choose what they can open.',
    s: [
      ['users', '.box table', 'People', 'Add a user, then open them to choose their areas.'],
      [
        'users/roles',
        '.pm',
        'Roles',
        'A role is a ready set of permissions. Give it to as many people as you like.',
      ],
      ['audit', '.box table', 'Activity log', 'Everything anyone did, with the time.', 'audit'],
      ['consent', '.box', 'Consent records', 'Proof of what each visitor agreed to.', 'consent'],
    ],
  },
  {
    id: 'set',
    n: 'Settings',
    m: 'settings',
    d: 'Logo, links, mail server and backup.',
    s: [
      ['settings/brand', '.lgo', 'Logo and links', 'Change the logo once and it changes everywhere.'],
      [
        'settings/mail',
        'form',
        'Mail server',
        'Enter your address and app password here. No developer needed.',
      ],
      ['settings/back', '.box', 'Backup', 'Download everything, or bring it back.'],
      ['health', '.kpis', 'Site health', 'A real check of every page and link.', 'health'],
    ],
  },
];

const myTours = () =>
  TOURS.map((t) => ({
    ...t,
    s: t.s.filter((s) => can(s[4] || t.m)),
  })).filter((t) => t.s.length && (can(t.m) || t.s.some((s) => s[4])));

const myVideos = () => myTours().filter((t) => can(t.m) && !(app.db.novid || []).includes(t.id));

views.help = (id) => {
  const T = myTours(),
    v = myVideos(),
    c = v.find((x) => x.id === id) || v[0];
  return (
    head(
      'Help',
      'Take a short tour of one area, or watch how it works. You see only the areas you can open.',
      button('Tour everything', 'tour', 'all', 'pri', 'play'),
    ) +
    (c
      ? `<div class="g21">${box(c.n, `<video class="vid" controls playsinline preload="metadata" poster="${videoAddress(c.id, 'jpg')}" src="${videoAddress(c.id, 'mp4')}"></video><p class="mut">${escapeHtml(c.d)} The video has captions and no sound.</p>`, can('settings', 2) ? button('Remove this video', 'vtog', c.id, 'sm') : '')}${box('Videos', `<ul class="vl">${v.map((x) => `<li><a data-a="go" data-v="help/${x.id}" href="#/help/${x.id}" class="${x === c ? 'on' : ''}"><img src="${videoAddress(x.id, 'jpg')}" alt=""><span><b>${escapeHtml(x.n)}</b>${escapeHtml(x.d)}</span></a></li>`).join('')}</ul>`)}</div>`
      : '') +
    box(
      'Tours',
      `<div class="trs">${T.map((t) => `<button type="button" data-a="tour" data-v="${t.id}"><b>${escapeHtml(t.n)}</b><span>${escapeHtml(t.d)}</span><small>${t.s.length} steps</small></button>`).join('')}</div>`,
    )
  );
};

const videoAddress = (i, x) => '/admin/help/' + i + '.' + x;
actions.tours = () =>
  modal(
    'Take a tour',
    `<p>Which area would you like to see?</p><div class="trs">${button('Everything I can open', 'tour', 'all', 'pri')}${myTours()
      .map(
        (t) =>
          `<button type="button" data-a="tour" data-v="${t.id}"><b>${escapeHtml(t.n)}</b><span>${escapeHtml(t.d)}</span></button>`,
      )
      .join(
        '',
      )}</div>${myVideos().length ? `<p>${pageLink('Watch the videos instead', 'help', 'more')}</p>` : ''}`,
    null,
    '',
  );

actions.tour = (id) => {
  closeModal();
  const S = myTours()
    .filter((t) => id === 'all' || t.id === id)
    .flatMap((t) =>
      t.s.map((s) => ({
        p: s[0],
        q: s[1],
        t: s[2],
        d: s[3],
        a: t.n,
      })),
    );
  if (!S.length) return;
  app.tour = {
    S,
    i: 0,
  };
  showTourStep();
};

function showTourStep() {
  const e = find('.tr');
  if (!app.tour) {
    e.hidden = true;
    e.innerHTML = '';
    return;
  }
  const s = app.tour.S[app.tour.i];
  if (app.route.join('/') !== s.p) go(s.p);
  let n = 0;
  const w = () => {
    if (!app.tour || app.tour.S[app.tour.i] !== s) return;
    const t = app.route.join('/') === s.p && findAll(s.q).find((x) => x.offsetWidth);
    if (!t && n++ < 25) return setTimeout(w, 120);
    const el = t || find('main');
    el.scrollIntoView({
      block: 'center',
    });
    setTimeout(() => {
      if (!app.tour || app.tour.S[app.tour.i] !== s) return;
      const r = el.getBoundingClientRect(),
        o = app.root.getBoundingClientRect(),
        H = innerHeight,
        y = Math.max(8, r.top - 8),
        h = Math.min(H - 16, r.height + 16, H * 0.62),
        bw = Math.min(360, innerWidth - 24),
        below = y + h + 190 < H,
        ly = below ? y + h + 14 : Math.max(12, Math.min(H - 210, y - 190 > 8 ? y - 190 : H - 215)),
        lx = Math.max(12, Math.min(innerWidth - bw - 12, r.left));
      e.hidden = false;
      e.innerHTML = `<div class="spot" style="left:${r.left - 8}px;top:${y}px;width:${Math.min(r.width + 16, innerWidth)}px;height:${h}px"></div><div class="trb" role="dialog" aria-label="Tour" style="left:${lx}px;top:${ly}px;width:${bw}px"><small>${escapeHtml(s.a)}, step ${app.tour.i + 1} of ${app.tour.S.length}</small><h2>${escapeHtml(s.t)}</h2><p>${escapeHtml(s.d)}</p><div class="row">${button('End tour', 'tx')}${app.tour.i ? button('Back', 'tb') : ''}${button(app.tour.i === app.tour.S.length - 1 ? 'Finish' : 'Next', 'tn', '', 'pri')}</div></div>`;
      find('[data-a=tn]', e).focus();
    }, 90);
  };
  w();
}

export const isTouring = () => !!app.tour;

export const stopTour = () => {
  app.tour = null;
};

export const endTour = () => {
  app.tour = null;
  if (!app.realUser && !app.user.toured) {
    app.user.toured = 1;
    save();
  }
  showTourStep();
};

actions.tx = endTour;

actions.tn = () => {
  if (++app.tour.i >= app.tour.S.length) {
    endTour();
    go('home');
    toast('Tour finished. Open Help to take it again.');
  } else showTourStep();
};

actions.tb = () => {
  app.tour.i--;
  showTourStep();
};
