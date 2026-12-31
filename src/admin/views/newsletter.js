import { moveToBin } from '../bin';
import { columnChart } from '../charts';
import {
  DAY,
  currentTime,
  escapeHtml,
  formatDate,
  formatDateTime,
  inputDateTime,
  isoDay,
  newId,
  timeAgo,
} from '../format';
import { LOGO, icon } from '../icons';
import { can, need } from '../permissions';
import { actions, views } from '../registry';
import { go, names } from '../router';
import { render } from '../shell';
import { app } from '../state';
import { log, save } from '../store';
import {
  box,
  button,
  downloadCsv,
  field,
  head,
  modal,
  modalValues,
  statusTag,
  table,
  tabs,
  toast,
  toggle,
} from '../ui';
import { pickFile } from '../uploads';
import { missingView } from './visits';

const NEWSLETTER_TABS = [
  ['subs', 'Subscribers'],
  ['mails', 'Email templates'],
  ['send', 'Campaigns'],
  ['out', 'Outbox'],
];
const mail = (m) =>
  `<div class="em"><div class="emt">${app.db.settings.brand.logo ? `<img src="${app.db.settings.brand.logo}" alt="" style="height:22px">` : LOGO}</div><h2>${escapeHtml(m.h)}</h2>${m.body
    .split(/\n\s*\n/)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join(
      '',
    )}${m.bt ? `<span class="b pri">${escapeHtml(m.bt)}</span>` : ''}${m.file ? `<p class="att">${icon('file', 16)}${escapeHtml(m.fn || 'Attachment')}</p>` : ''}<footer>${escapeHtml(app.db.settings.links.address)}. ${escapeHtml(app.db.settings.links.email)}<br>You receive this because you signed up. Unsubscribe</footer></div>`;
export const isMailReady = () => app.db.settings.mail.ok;
const mailWarning = () =>
  isMailReady()
    ? ''
    : `<div class="call soft"><div><b>The mail server is not connected yet</b><p>Messages wait in the outbox. They go out as soon as the mail server in Settings works.</p></div>${can('settings') ? button('Mail settings', 'push', 'settings/mail') : ''}</div>`;

views.news = (t = 'subs', id) => {
  const ed = can('news', 2);
  if (t === 'mails' && id) return templateView(id);
  const h =
    head(
      'Newsletter',
      'Who signed up, what they receive and what is waiting to go out.',
      t === 'subs' && ed
        ? button('Add a subscriber', 'sadd', '', 'pri', 'plus') + button('Export', 'csvsub', '', '', 'file')
        : t === 'mails' && ed
          ? button('New template', 'mnew', '', 'pri', 'plus')
          : t === 'send' && ed
            ? button('New campaign', 'cnew', '', 'pri', 'plus')
            : '',
    ) + tabs(NEWSLETTER_TABS, t, 'news');
  if (t === 'mails')
    return (
      h +
      `<div class="tg">${app.db.mails
        .map(
          (m) =>
            `<a data-a="go" data-v="news/mails/${m.id}" href="#/news/mails/${m.id}"><div class="tn">${mail(m)}</div><b>${escapeHtml(m.n)}</b><span>${
              {
                subscribe: 'Sent when someone subscribes',
                contact: 'Sent when someone writes to you',
                campaign: 'Used in campaigns',
              }[m.k]
            }</span></a>`,
        )
        .join('')}</div>`
    );
  if (t === 'send')
    return (
      h +
      mailWarning() +
      box(
        'Campaigns',
        table(
          ['Campaign', 'Template', 'To', 'When', 'Status'],
          app.db.camps.map((c) => ({
            c: [
              `<b>${escapeHtml(c.n)}</b>`,
              escapeHtml(
                (
                  app.db.mails.find((m) => m.id === c.m) || {
                    n: 'Removed',
                  }
                ).n,
              ),
              c.to + ' people',
              formatDateTime(c.at),
              statusTag(c.st),
            ],
          })),
          'No campaign yet.',
        ),
      )
    );
  if (t === 'out')
    return (
      h +
      mailWarning() +
      box(
        'Outbox',
        table(
          ['To', 'Subject', 'Prepared', 'Status'],
          app.db.out.slice(0, 60).map((o) => ({
            c: [
              escapeHtml(o.to),
              `<b>${escapeHtml(o.sub)}</b>`,
              timeAgo(o.at),
              statusTag(o.st) + (o.error ? `<small>${escapeHtml(o.error)}</small>` : ''),
            ],
          })),
          'Nothing is waiting.',
        ),
      )
    );
  const S = app.db.subs,
    g = Array(6).fill(0);
  S.forEach((s) => {
    const w = Math.floor((currentTime() - s.at) / (5 * DAY));
    if (w < 6) g[5 - w]++;
  });
  return (
    h +
    `<div class="g21">${box(
      'Subscribers',
      table(
        ['Email', 'Signed up from', 'When', 'Receives email', ''],
        S.map((s) => ({
          c: [
            `<b>${escapeHtml(s.em)}</b>`,
            escapeHtml(s.src),
            timeAgo(s.at),
            ed ? toggle(s.on, 'son', s.id, 'Email ' + s.em) : s.on ? 'Yes' : 'No',
            ed ? button('Remove', 'sdel', s.id, 'sm') : '',
          ],
        })),
        'Nobody has signed up yet.',
      ),
    )}<div>${box(
      'New sign-ups',
      columnChart(
        [
          {
            n: 'Sign-ups',
            v: g,
          },
        ],
        g.map((_, i) =>
          formatDate(currentTime() - (5 - i) * 5 * DAY, {
            month: 'short',
            day: 'numeric',
          }),
        ),
        {
          w: 420,
          h: 220,
        },
      ),
    )}${box('Sign-up form', `<div class="swr"><span>Show the form in the website footer</span>${toggle(app.db.settings.news.on, 'non', '', 'Show the sign-up form')}</div>`)}</div></div>`
  );
};

actions.non = () => {
  if (!need('news', 3)) return;
  app.db.settings.news.on = !app.db.settings.news.on;
  log(app.db.settings.news.on ? 'Showed the sign-up form' : 'Hid the sign-up form', 'Footer', 'news');
  save();
  render();
};

actions.son = (id) => {
  const s = app.db.subs.find((x) => x.id === id);
  s.on = !s.on;
  save();
  render();
};

actions.sdel = (id) => {
  const i = app.db.subs.findIndex((x) => x.id === id);
  moveToBin('subs', i, app.db.subs[i].em);
  render();
};

actions.csvsub = () =>
  downloadCsv(
    'subscribers',
    ['Email', 'From', 'When', 'Receives email'],
    app.db.subs.map((s) => [s.em, s.src, isoDay(s.at), s.on ? 'Yes' : 'No']),
  );

actions.sadd = () =>
  modal(
    'Add a subscriber',
    field('Email', 'em', '', {
      type: 'email',
      help: 'Only add people who agreed to receive email.',
    }),
    () => {
      const e = modalValues().em.trim();
      if (!/^\S+@\S+\.\S+$/.test(e)) return (toast('Please enter a valid email', 'bad'), false);
      if (app.db.subs.some((s) => s.em === e)) return (toast('Already on the list', 'bad'), false);
      app.db.subs.unshift({
        id: newId('M'),
        em: e,
        at: currentTime(),
        src: 'Added by hand',
        on: true,
      });
      log('Added a subscriber', e, 'news');
      save();
      render();
      return true;
    },
    'Add',
  );

actions.mnew = () => {
  const m = {
    id: newId('T'),
    n: 'New template',
    k: 'campaign',
    sub: '',
    h: 'Write a heading',
    body: 'Write your message here.',
    bt: '',
    bl: '',
    file: '',
  };
  app.db.mails.push(m);
  log('Added an email template', m.n, 'news');
  save();
  go('news/mails/' + m.id, 'push');
};

function templateView(id) {
  const m = app.db.mails.find((x) => x.id === id);
  if (!m) return missingView('This template was removed.', 'news/mails');
  names['news/mails/' + id] = m.n;
  const ed = can('news', 2);
  return (
    head(
      escapeHtml(m.n),
      {
        subscribe: 'This goes to every new subscriber.',
        contact: 'This goes to everyone who sends an enquiry.',
        campaign: 'Use this in a campaign.',
      }[m.k],
      ed && m.k === 'campaign' ? button('Delete', 'mtdel', id) : '',
    ) +
    `<div class="g2">${box(
      '',
      `<form data-form="mail" data-id="${id}">${field('Template name', 'n', m.n)}${field('Subject line', 'sub', m.sub)}${field('Heading', 'h', m.h)}${field(
        'Message',
        'body',
        m.body,
        {
          area: 7,
        },
      )}<div class="fg two">${field('Button words', 'bt', m.bt)}${field('Button link', 'bl', m.bl)}</div><div class="swr"><span>${m.file ? 'Attached: ' + escapeHtml(m.fn) : 'No file attached'}</span>${ed ? button(m.file ? 'Remove file' : 'Attach a file', m.file ? 'mfx' : 'mfile', id, 'sm') : ''}</div>${ed ? '<button class="b pri" type="submit">Save template</button>' : ''}</form>`,
    )}${box('Preview', `<p class="mut">Subject: <b>${escapeHtml(m.sub || 'No subject yet')}</b></p>${mail(m)}`)}</div>`
  );
}

actions.mfx = (id) => {
  const m = app.db.mails.find((x) => x.id === id);
  m.file = '';
  m.fn = '';
  save();
  render();
};

actions.mfile = (id) =>
  pickFile((d, n) => {
    const m = app.db.mails.find((x) => x.id === id);
    m.file = d;
    m.fn = n;
    log('Attached a file', n, 'news');
    save();
    render();
    toast(n + ' attached');
  });

actions.mtdel = (id) => {
  const i = app.db.mails.findIndex((x) => x.id === id);
  moveToBin('mails', i, app.db.mails[i].n);
  go('news/mails');
};

actions.cnew = () =>
  need('news', 2) &&
  modal(
    'New campaign',
    field('Name', 'n', '') +
      field('Template', 'm', '', {
        opts: app.db.mails.filter((m) => m.k === 'campaign').map((m) => [m.id, m.n]),
      }) +
      field('Send at', 'at', inputDateTime(currentTime() + 36e5), {
        type: 'datetime-local',
      }) +
      `<p>Goes to ${app.db.subs.filter((s) => s.on).length} subscribers who receive email.</p>`,
    () => {
      if (!need('news', 3)) return false;
      const v = modalValues(),
        m = app.db.mails.find((x) => x.id === v.m);
      if (!v.n.trim()) return (toast('Please enter a name', 'bad'), false);
      if (!m || !m.sub) return (toast('The template needs a subject line', 'bad'), false);
      const T = app.db.subs.filter((s) => s.on);
      app.db.camps.unshift({
        id: newId('K'),
        n: v.n,
        m: m.id,
        at: +new Date(v.at),
        to: T.length,
        st: 'Scheduled',
      });
      log('Prepared a campaign', v.n, 'news', T.length + ' people');
      save();
      render();
      toast('The campaign is planned');
      return true;
    },
    'Prepare',
  );
