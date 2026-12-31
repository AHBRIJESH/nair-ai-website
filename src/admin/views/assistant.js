import { api } from '../api';
import { hasSound } from '../chime';
import { find } from '../dom';
import { DAY, currentTime, escapeHtml, formatDateTime, isoDay, newId, timeAgo } from '../format';
import { can, need } from '../permissions';
import { pageName } from '../records';
import { actions, views } from '../registry';
import { go } from '../router';
import { badge, render } from '../shell';
import { app } from '../state';
import { log, replaceRecord, save } from '../store';
import { box, button, field, head, modal, modalValues, table, tabs, tag, toast, toggle } from '../ui';

views.nair = (t = 'talks') => {
  const ed = can('nair', 2),
    h =
      head(
        'Nair assistant',
        'Read what visitors ask, answer them yourself, and decide what Nair may say.',
        (t === 'talks' && ed
          ? `<div class="dsk"><span>Available for live chat</span>${toggle(app.user.desk !== false, 'desk', '', 'Available for live chat')}</div>`
          : '') + (t === 'answers' && ed ? button('Add an answer', 'qadd', '', 'pri', 'plus') : ''),
      ) +
      tabs(
        [
          ['talks', 'Conversations'],
          ['answers', 'Answers'],
          ['miss', 'Unanswered'],
        ],
        t,
        'nair',
      );
  if (t === 'miss')
    return (
      h +
      box(
        'Questions Nair could not answer',
        '<p class="mut" style="margin:0 0 14px">Share these with the team that looks after the connected assistant, so they can add the missing information.</p>' +
          table(
            ['Question', '>Times asked', 'Last asked', ''],
            app.db.miss.map((m, i) => ({
              c: [
                `<b>${escapeHtml(m.q)}</b>`,
                m.n,
                timeAgo(m.at),
                ed ? button('Write an answer', 'qmiss', i, 'sm pri') + button('Ignore', 'qign', i, 'sm') : '',
              ],
            })),
            'Nair had an answer for everything.',
          ),
      )
    );
  if (t === 'answers') {
    const q = (app.view.nq || '').toLowerCase();
    return (
      h +
      box(
        '',
        `<p class="mut" style="margin:0 0 14px">The website chat now answers from the assistant that NAIR.AI connected. These saved answers are kept here, and only their questions are used, as suggestions in the chat.</p><div class="bar"><input type="search" id="nq" data-q="nq" value="${escapeHtml(app.view.nq || '')}" placeholder="Search answers" aria-label="Search answers"><span class="mut">${app.db.qa.filter((x) => x.on).length} answers in use</span></div>` +
          table(
            ['Question and answer', 'In use', ''],
            app.db.qa
              .filter((x) => !q || (x.q + x.a).toLowerCase().includes(q))
              .map((x) => ({
                c: [
                  `<b>${escapeHtml(x.q)}</b><small>${escapeHtml(x.a)}</small>`,
                  ed ? toggle(x.on, 'qon', x.id, 'Use this answer') : x.on ? 'Yes' : 'No',
                  ed ? button('Edit', 'qed', x.id, 'sm') : '',
                ],
              })),
          ),
      )
    );
  }
  const k = currentTalk();
  return h + (k ? conversationView(k, ed) : box('', '<p class="empty">Nobody has talked with Nair yet.</p>'));
};

actions.tk = (v) => {
  app.view.tk = v;
  app.view.hd = '';
  render();
  if (innerWidth < 901)
    find('.hbx').scrollIntoView({
      block: 'start',
    });
};

const QUICK_REPLIES = [
  'Hello, this is ' + '{n}' + ' from NAIR.AI. How can I help?',
  'Could you tell me a little more about the task?',
  'Would you like to book a short meeting?',
];
const visitorOf = (id) => app.db.presence[id] || {};
export const isHere = (k) => !!visitorOf(k.id).here;
const hrank = (k) => (k.h === 'wait' && isHere(k) ? 0 : k.h === 'on' ? 1 : 2);
const sortedTalks = () => [...app.db.talks].sort((a, b) => hrank(a) - hrank(b) || b.at - a.at);
export const currentTalk = () => app.db.talks.find((x) => x.id === app.view.tk) || sortedTalks()[0];

/** Sends one live chat step to the server and shows the answer at once. */
export async function talk(id, action, text) {
  try {
    const r = await api('/api/admin/talks/' + id, {
      method: 'POST',
      json: {
        action,
        text,
      },
    });
    if (r.talk) replaceRecord('talks', id, r.talk);
    return r;
  } catch (error) {
    toast(error.message, 'bad');
    return null;
  }
}

const talkTag = (x) =>
  x.h === 'wait'
    ? isHere(x)
      ? tag('Waiting now', 'bad')
      : tag('Left before an answer', 'warn')
    : x.h === 'on'
      ? tag('With ' + (x.hn || 'the team').split(' ')[0], 'good')
      : x.h === 'left'
        ? tag('Left an email', 'blue')
        : x.want && x.open
          ? tag('Wants a person', 'bad')
          : x.open
            ? tag('New', 'blue')
            : '';
const talkList = (k) =>
  sortedTalks()
    .map(
      (x) =>
        `<button type="button" data-a="tk" data-v="${x.id}" aria-pressed="${x === k}"><b>${escapeHtml(x.who || 'Visitor')}</b><small>${timeAgo(x.at)}</small><span>${escapeHtml((x.m.filter((m) => m[0] === 1).pop() || [0, ''])[1])}</span>${talkTag(x)}</button>`,
    )
    .join('');
const messagesHtml = (k) =>
  k.m
    .map(
      (m) =>
        `<p class="${['nr', '', 'me', 'sy'][m[0]]}">${m[0] === 0 ? '<small>Nair</small>' : m[0] === 2 ? `<small>${escapeHtml(m[2] || '')}</small>` : ''}${escapeHtml(m[1])}</p>`,
    )
    .join('');

const presenceText = (k) => {
  const r = visitorOf(k.id);
  if (!/^(wait|on)$/.test(k.h || '')) return '';
  return !r.here
    ? 'The visitor is no longer on the website.'
    : r.typing
      ? 'The visitor is writing…'
      : 'On the website now: ' + escapeHtml(pageName(r.page || '/'));
};

const conversationView = (k, ed) => {
  const live_ = /^(wait|on)$/.test(k.h || ''),
    mine = k.h === 'on' && k.hi === app.user.id;
  return `<div class="ib2"><div class="ibl">${talkList(k)}</div><section class="box hbx" data-sig="${k.id + (k.h || '') + (k.hi || '')}"><header><h2>${escapeHtml(k.who || 'Visitor')}</h2><div class="row">${/^S-/.test(k.who || '') ? button('Watch their visit', 'push', 'sessions/' + k.who, 'sm') : ''}${can('crm', 2) ? button('Add to follow-ups', 't2l', k.id, 'sm') : ''}${ed && k.h === 'wait' && live_ ? button('Join this chat', 'hjoin', k.id, 'sm pri') : ''}${ed && mine ? button('End chat', 'hend', k.id, 'sm') : ''}${k.open && ed && !live_ ? button('Mark as handled', 'tdone', k.id, 'sm pri') : ''}</div></header><p class="mut">${escapeHtml(k.via || 'Typed')}, ${formatDateTime(k.at)}</p><p class="prs" role="status">${presenceText(k)}</p><div class="cv" aria-live="polite">${messagesHtml(k)}</div>${ed && live_ ? (mine ? `<div class="qr">${QUICK_REPLIES.map((q, i) => `<button type="button" class="chip" data-a="hq" data-v="${i}">${escapeHtml(q.replace('{n}', app.user.n.split(' ')[0]))}</button>`).join('')}</div><div class="hcm"><textarea class="hin" rows="2" aria-label="Your message" placeholder="Write to the visitor. Enter sends, Shift and Enter adds a line.">${escapeHtml(app.view.hd || '')}</textarea>${button('Send', 'hsend', k.id, 'pri')}</div>` : k.h === 'on' ? `<div class="hcm nt"><p>${escapeHtml(k.hn)} is talking with this visitor.</p>${button('Take over', 'hjoin', k.id, 'sm')}</div>` : `<div class="hcm nt"><p>Nair has stepped back. Join, and your messages appear in the visitor’s chat.</p>${button('Join this chat', 'hjoin', k.id, 'pri')}</div>`) : ''}</section></div>`;
};

actions.hjoin = async (id) => {
  if (!need('nair', 2)) return;
  if (!(await talk(id, 'join'))) return;
  app.view.tk = id;
  app.view.hd = '';
  badge();
  if (app.route[0] !== 'nair') go('nair/talks');
  else render();
  const i = find('.hin');
  i && i.focus();
};

actions.hsend = async (id) => {
  const i = find('.hin'),
    t = i && i.value.trim();
  if (!t) return;
  id = id || currentTalk().id;
  i.value = app.view.hd = '';
  if (!(await talk(id, 'say', t))) {
    i.value = app.view.hd = t;
    return;
  }
  talkTick();
  i.focus();
};

actions.hend = async (id) => {
  if (await talk(id, 'end')) render();
};

actions.hq = (v) => {
  const i = find('.hin');
  i.value = app.view.hd = QUICK_REPLIES[v].replace('{n}', app.user.n.split(' ')[0]);
  i.focus();
};

actions.hopen = (id) => {
  app.view.tk = id;
  app.view.hd = '';
  go('nair/talks');
};

actions.desk = () => {
  if (!need('nair', 2)) return;
  app.user.desk = app.user.desk === false;
  save();
  render();
  toast(app.user.desk ? 'Visitors can reach you in the chat' : 'Visitors are asked to leave an email');
};

export const talkTick = () => {
  if (!app.user || (document.hidden && !hasSound())) return;
  if (
    app.route[0] !== 'nair' ||
    (app.route[1] && app.route[1] !== 'talks') ||
    app.tour ||
    !find('.mod').hidden
  )
    return;
  const k = currentTalk(),
    b = find('.hbx');
  if (!k) return;
  if (!b || b.dataset.sig !== k.id + (k.h || '') + (k.hi || '')) return render();
  find('.ibl').innerHTML = talkList(k);
  const h = messagesHtml(k),
    c = find('.cv');
  if (c.dataset.n !== String(k.m.length)) {
    c.dataset.n = k.m.length;
    c.innerHTML = h;
    c.scrollTop = 1e6;
  }
  find('.prs').textContent = presenceText(k).replace(/&amp;/g, '&');
};

actions.tdone = (id) => {
  const t = app.db.talks.find((x) => x.id === id);
  t.open = 0;
  t.want = 0;
  log('Handled a conversation', t.who || 'Visitor', 'nair');
  save();
  render();
};

actions.t2l = (id) => {
  const t = app.db.talks.find((x) => x.id === id),
    l = {
      id: newId('L'),
      n: /^S-/.test(t.who || '') || !t.who || t.who === 'Visitor' ? 'Visitor from chat' : t.who,
      co: '',
      em: '',
      ph: '',
      q: (t.m.find((m) => m[0]) || [0, ''])[1],
      st: 'New',
      next: isoDay(currentTime() + DAY),
      val: 0,
      at: currentTime(),
      by: app.user.id,
      src: 'Chat with Nair',
      ses: /^S-/.test(t.who || '') ? t.who : '',
      log: [
        {
          at: currentTime(),
          t: 'Added from a conversation with Nair',
          n: app.user.n,
        },
      ],
    };
  app.db.leads.unshift(l);
  log('Added to follow-ups', l.n, 'crm');
  save();
  go('crm/' + l.id, 'push');
};

const answerForm = (x, ok) =>
  modal(
    x.id ? 'Edit answer' : 'Add an answer',
    field('Question', 'q', x.q || '') +
      field('Answer', 'a', x.a || '', {
        area: 5,
        help: 'Nair reads this aloud too, so keep it to two or three short sentences.',
      }),
    () => {
      const v = modalValues();
      if (!v.q.trim() || !v.a.trim()) return (toast('Please fill in both', 'bad'), false);
      ok(v);
      save();
      render();
      toast('Nair uses this answer now');
      return true;
    },
  );

actions.qon = (id) => {
  if (!need('nair', 2)) return;
  const x = app.db.qa.find((q) => q.id === id);
  x.on = !x.on;
  log(x.on ? 'Turned on an answer' : 'Turned off an answer', x.q, 'nair');
  save();
  render();
};

actions.qed = (id) => {
  const x = app.db.qa.find((q) => q.id === id);
  answerForm(x, (v) => {
    Object.assign(x, v);
    log('Edited an answer', x.q, 'nair');
  });
};

actions.qadd = () =>
  answerForm({}, (v) => {
    app.db.qa.push({
      id: newId('Q'),
      ...v,
      on: true,
    });
    log('Added an answer', v.q, 'nair');
  });

actions.qmiss = (i) => {
  const m = app.db.miss[i];
  answerForm(
    {
      q: m.q,
    },
    (v) => {
      app.db.qa.push({
        id: newId('Q'),
        ...v,
        on: true,
      });
      app.db.miss.splice(+i, 1);
      log('Answered an open question', v.q, 'nair');
    },
  );
};

actions.qign = (i) => {
  app.db.miss.splice(+i, 1);
  save();
  render();
};
