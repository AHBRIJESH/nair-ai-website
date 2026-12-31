import { donut } from '../charts';
import { find, findAll } from '../dom';
import {
  DAY,
  currentTime,
  escapeHtml,
  formatDate,
  formatDateTime,
  formatDuration,
  formatTime,
  inputDateTime,
  isoDay,
  money,
  newId,
  timeAgo,
} from '../format';
import { icon } from '../icons';
import { can, need } from '../permissions';
import { printDoc } from '../print';
import { countBy, invoiceTotal, pageName, sessions, userOf } from '../records';
import { actions, views } from '../registry';
import { go } from '../router';
import { render } from '../shell';
import { app } from '../state';
import { log, save } from '../store';
import {
  avatar,
  box,
  button,
  closeModal,
  downloadCsv,
  field,
  head,
  modal,
  modalValues,
  pageLink,
  statusTag,
  table,
  toast,
} from '../ui';
import { interestTag, score } from './dashboard';
import { isMailReady } from './newsletter';
import { missingView } from './visits';

const STAGES = ['New', 'Contacted', 'Proposal', 'Won', 'Lost'];

views.crm = (id) => {
  if (id) return leadView(id);
  const q = (app.view.lq || '').toLowerCase(),
    L = app.db.leads.filter((l) => !q || (l.n + l.co + l.em).toLowerCase().includes(q)),
    bd = (app.view.lv || 'Board') === 'Board';
  return (
    head(
      'Follow-ups',
      'A visitor appears here as soon as they leave their name.',
      (can('crm', 2) ? button('Add a person', 'ladd', '', 'pri', 'plus') : '') +
        button('Export', 'csvcrm', '', '', 'file'),
    ) +
    `<div class="bar"><input type="search" id="lq" data-q="lq" value="${escapeHtml(app.view.lq || '')}" placeholder="Search a name or company" aria-label="Search people"><div class="seg">${['Board', 'List'].map((x) => `<button type="button" data-a="lv" data-v="${x}" aria-pressed="${(app.view.lv || 'Board') === x}">${x}</button>`).join('')}</div></div>` +
    (bd
      ? `<div class="kan">${STAGES.map((s) => {
          const X = L.filter((l) => l.st === s);
          return `<section data-drop="${s}"><header><h2>${s}</h2><span>${X.length}</span><em>${money(X.reduce((a, l) => a + (+l.val || 0), 0))}</em></header>${
            X.map(
              (l) =>
                `<a class="kc" draggable="${can('crm', 2)}" data-id="${l.id}" data-a="go" data-v="crm/${l.id}" href="#/crm/${l.id}"><b>${escapeHtml(l.n)}</b><span>${escapeHtml(l.co || l.em || 'No company')}</span><div>${interestTag(score(l).n)}${
                  l.next && !['Won', 'Lost'].includes(s)
                    ? `<small class="${l.next < isoDay(currentTime()) ? 'late' : ''}">${
                        l.next < isoDay(currentTime())
                          ? 'Overdue'
                          : l.next === isoDay(currentTime())
                            ? 'Today'
                            : formatDate(l.next + 'T12:00', {
                                month: 'short',
                                day: 'numeric',
                              })
                      }</small>`
                    : ''
                }</div></a>`,
            ).join('') || '<p class="empty">Empty</p>'
          }</section>`;
        }).join('')}</div>`
      : box(
          '',
          table(
            ['Person', 'Company', 'Stage', 'Score', '>Value', 'Next follow-up', 'Owner'],
            L.map((l) => ({
              p: 'crm/' + l.id,
              c: [
                `<b>${escapeHtml(l.n)}</b>`,
                escapeHtml(l.co),
                statusTag(l.st),
                interestTag(score(l).n),
                money(l.val),
                l.next ? formatDate(l.next + 'T12:00') : '',
                escapeHtml(
                  (
                    userOf(l.by) || {
                      n: 'Nobody yet',
                    }
                  ).n,
                ),
              ],
            })),
          ),
        ))
  );
};

actions.lv = (v) => {
  app.view.lv = v;
  render();
};

actions.csvcrm = () =>
  downloadCsv(
    'follow-ups',
    ['Name', 'Company', 'Email', 'Phone', 'Stage', 'Value', 'Question'],
    app.db.leads.map((l) => [l.n, l.co, l.em, l.ph, l.st, l.val, l.q]),
  );

actions.ladd = () =>
  need('crm') &&
  modal(
    'Add a person',
    field('Name', 'n', '') +
      field('Company', 'co', '') +
      field('Email', 'em', '', {
        type: 'email',
      }) +
      field('Phone', 'ph', '') +
      field('What do they need?', 'q', '', {
        area: 3,
      }),
    () => {
      const v = modalValues();
      if (!v.n.trim()) return (toast('Please enter a name', 'bad'), false);
      const l = {
        id: newId('L'),
        ...v,
        st: 'New',
        next: isoDay(currentTime() + DAY),
        val: 0,
        at: currentTime(),
        by: app.user.id,
        src: 'Added by hand',
        log: [
          {
            at: currentTime(),
            t: 'Added by hand',
            n: app.user.n,
          },
        ],
      };
      app.db.leads.unshift(l);
      log('Added a person', l.n, 'crm');
      save();
      go('crm/' + l.id, 'push');
      return true;
    },
    'Add',
  );

export const moveLead = (l, s) => {
  if (l.st === s) return;
  l.log.unshift({
    at: currentTime(),
    t: 'Moved from ' + l.st + ' to ' + s,
    n: app.user.n,
  });
  l.st = s;
  log('Moved to ' + s, l.n, 'crm');
  save();
};

function leadView(id) {
  const l = app.db.leads.find((x) => x.id === id);
  if (!l) return missingView('This person was removed.', 'crm');
  const s = l.ses && sessions().find((x) => x.id === l.ses),
    sc = score(l),
    ed = can('crm', 2);
  return (
    head(
      escapeHtml(l.n),
      [escapeHtml(l.co), l.src && 'From ' + escapeHtml(l.src), timeAgo(l.at)].filter(Boolean).join('. '),
      (ed
        ? button('Draft a proposal', 'l2p', id, 'pri') +
          (l.st === 'Won' && !app.db.clients.some((c) => c.em === l.em)
            ? button('Make a client', 'l2c', id)
            : '')
        : '') + (l.em ? `<a class="b" href="mailto:${escapeHtml(l.em)}">${icon('mail', 18)}Email</a>` : ''),
    ) +
    `<div class="steps">${STAGES.map((x) => `<button type="button" ${ed ? '' : 'disabled'} data-a="lst" data-v="${id}|${x}" aria-pressed="${l.st === x}">${x}</button>`).join('')}</div><div class="g21">${box(
      'Notes and history',
      (ed
        ? `<div class="nt"><textarea id="ln" rows="2" placeholder="Write what happened, or what to do next" aria-label="New note"></textarea>${button('Save note', 'lnote', id, 'pri')}</div>`
        : '') +
        `<ul class="act pad">${l.log
          .map(
            (x) =>
              `<li>${avatar(
                {
                  n: x.n,
                },
                30,
              )}<span>${escapeHtml(x.t)}<small>${escapeHtml(x.n)}, ${timeAgo(x.at)}</small></span></li>`,
          )
          .join('')}</ul>`,
    )}<div>${box(
      'Details',
      `<form data-form="lead" data-id="${id}">${field('Next follow-up', 'next', l.next, {
        type: 'date',
      })}${field('Possible value, US dollars', 'val', l.val, {
        type: 'number',
      })}${field('Owner', 'by', l.by, {
        opts: [['', 'Nobody yet'], ...app.db.users.map((u) => [u.id, u.n])],
      })}${field('Email', 'em', l.em)}${field('Phone', 'ph', l.ph)}${field('What they asked', 'q', l.q, {
        area: 3,
      })}${ed ? `<button class="b pri" type="submit">Save details</button>` : ''}</form>`,
    )}${box('Interest score: ' + sc.n, `<ul class="chk">${sc.w.map((w) => `<li>${icon('ok', 16)}${escapeHtml(w)}</li>`).join('') || '<li>Not enough information yet</li>'}</ul>${s ? pageLink('Watch their visit', 'sessions/' + s.id, 'more').replace('data-a="go"', 'data-a="push"') : ''}`)}</div></div>`
  );
}

actions.lst = (v) => {
  if (!need('crm')) return;
  const [i, s] = v.split('|');
  moveLead(
    app.db.leads.find((l) => l.id === i),
    s,
  );
  render();
};

actions.lnote = (id) => {
  const t = find('#ln').value.trim();
  if (!t) return toast('Write a note first', 'bad');
  const l = app.db.leads.find((x) => x.id === id);
  l.log.unshift({
    at: currentTime(),
    t,
    n: app.user.n,
  });
  log('Added a note', l.n, 'crm');
  save();
  render();
  toast('Note saved');
};

actions.l2c = (id) => {
  if (!need('clients')) return;
  const l = app.db.leads.find((x) => x.id === id),
    c = {
      id: newId('C'),
      n: l.co || l.n,
      who: l.n,
      em: l.em,
      ind: '',
      st: 'Active',
      plan: 0,
      ren: isoDay(currentTime() + 365 * DAY),
      svc: '',
      at: currentTime(),
      log: [
        {
          at: currentTime(),
          t: 'Became a client',
          n: app.user.n,
        },
      ],
    };
  app.db.clients.unshift(c);
  log('Made a client', c.n, 'clients');
  save();
  go('clients/' + c.id, 'push');
};

actions.l2p = (id) => {
  if (!need('proposals')) return;
  const l = app.db.leads.find((x) => x.id === id),
    s = l.ses && sessions().find((x) => x.id === l.ses),
    pg = l.pg || '',
    S = /agent/.test(pg) ? 0 : /govern/.test(pg) ? 2 : /train/.test(pg) ? 3 : /consult/.test(pg) ? 4 : 1,
    B = [
      ['AI Agents & Automation', 'one channel, with your team approving every reply', 14500],
      ['Custom AI Solutions', 'one tool, built around your own documents', 18500],
      ['AI Governance & Security', 'clear rules, approved tools and a named reviewer', 9800],
      ['AI Training & Adoption', 'short lessons built on the work your team already does', 6200],
      ['AI Consulting & Strategy', 'one ranked list of opportunities and a first step', 4800],
    ][S],
    p = {
      id: newId('R'),
      t: B[0] + ' for ' + (l.co || l.n),
      lead: id,
      st: 'Draft',
      at: currentTime(),
      by: app.user.n,
      svc: B[0],
      why: [
        ...(s
          ? [...s.pages]
              .sort((a, b) => b.s - a.s)
              .slice(0, 2)
              .map((x) => 'Spent ' + formatDuration(x.s) + ' on ' + pageName(x.p))
          : []),
        'Wrote: ' + (l.q || 'No message'),
      ],
      intro: `You told us: “${l.q || 'your team would like to save time'}” This proposal covers ${B[1]}.`,
      steps:
        'Agree the task and the measure of success\nCollect sample files\nBuild and test with your examples\nTrain the team and go live',
      items: [
        {
          t: 'Setup and testing',
          q: 1,
          r: B[2],
        },
        {
          t: 'Team training',
          q: 1,
          r: 1800,
        },
      ],
    };
  app.db.props.unshift(p);
  if (l.st === 'New' || l.st === 'Contacted') moveLead(l, 'Proposal');
  log('Drafted a proposal', p.t, 'proposals');
  save();
  go('proposals/' + p.id, 'push');
  toast('Draft written from their visit and message');
};

export const items = (it, ed) =>
  `<div class="tw"><table class="it"><thead><tr><th>Item</th><th class="n">Quantity</th><th class="n">Price</th><th class="n">Total</th>${ed ? '<th></th>' : ''}</tr></thead><tbody>${it.map((x, i) => `<tr>${ed ? `<td><input data-it="${i}.t" value="${escapeHtml(x.t)}" aria-label="Item"></td><td class="n"><input data-it="${i}.q" type="number" min="0" value="${x.q}" aria-label="Quantity"></td><td class="n"><input data-it="${i}.r" type="number" min="0" value="${x.r}" aria-label="Price"></td><td class="n itt">${money(x.q * x.r)}</td><td><button type="button" class="ib" data-a="itx" data-v="${i}" aria-label="Remove item">${icon('bin', 18)}</button></td>` : `<td>${escapeHtml(x.t)}</td><td class="n">${x.q}</td><td class="n">${money(x.r)}</td><td class="n">${money(x.q * x.r)}</td>`}</tr>`).join('')}</tbody></table></div>${ed ? button('Add an item', 'ita', '', 'sm', 'plus') : ''}`;
export const currentDocument = () =>
  app.route[0] === 'proposals'
    ? app.db.props.find((p) => p.id === app.route[1])
    : app.db.invoices.find((i) => i.id === app.route[1]);

actions.ita = () => {
  readDocument();
  currentDocument().items.push({
    t: '',
    q: 1,
    r: 0,
  });
  save();
  render();
};

actions.itx = (i) => {
  readDocument();
  currentDocument().items.splice(+i, 1);
  save();
  render();
};

export const readDocument = () => {
  const f = find('[data-form]');
  if (!f) return;
  const o = currentDocument() || {};
  findAll('[data-f]', f).forEach((e) => {
    o[e.dataset.f] = e.value;
  });
};

views.proposals = (id) => {
  if (!id)
    return (
      head(
        'Proposals',
        'Drafted from what a visitor read and asked. Nothing is sent until a person approves it.',
      ) +
      box(
        '',
        table(
          ['Proposal', 'For', 'Status', '>Total', 'Written'],
          app.db.props.map((p) => ({
            p: 'proposals/' + p.id,
            c: [
              `<b>${escapeHtml(p.t)}</b>`,
              escapeHtml((app.db.leads.find((l) => l.id === p.lead) || {}).n || ''),
              statusTag(p.st),
              money(invoiceTotal(p)),
              timeAgo(p.at),
            ],
          })),
          'No proposal yet. Open a person in Follow-ups and choose Draft a proposal.',
        ),
      )
    );
  const p = app.db.props.find((x) => x.id === id);
  if (!p) return missingView('This proposal was removed.', 'proposals');
  const l = app.db.leads.find((x) => x.id === p.lead) || {},
    ed = can('proposals', 2) && !['Approved', 'Sent'].includes(p.st);
  return (
    head(
      escapeHtml(p.t),
      `${statusTag(p.st)} For ${escapeHtml(l.n || '')}${l.em ? ', ' + escapeHtml(l.em) : ''}`,
      button('Printable copy', 'pprint', id, '', 'file') +
        (p.st === 'Draft' && ed ? button('Send for review', 'pst', id + '|Needs review', 'pri') : '') +
        (p.st === 'Needs review' && can('proposals', 3)
          ? button('Approve', 'pst', id + '|Approved', 'pri')
          : '') +
        (p.st === 'Approved' && can('proposals', 3)
          ? button('Mark as sent', 'pst', id + '|Sent', 'pri')
          : '') +
        (['Approved', 'Needs review'].includes(p.st) && can('proposals', 2)
          ? button('Back to draft', 'pst', id + '|Draft')
          : ''),
    ) +
    `<div class="g21">${box(
      'Proposal',
      ed
        ? `<form data-form="prop" data-id="${id}">${field('Title', 't', p.t)}${field(
            'Opening',
            'intro',
            p.intro,
            {
              area: 4,
            },
          )}${field('Steps, one per line', 'steps', p.steps, {
            area: 5,
          })}${items(p.items, 1)}<p class="tot">Total <b>${money(invoiceTotal(p))}</b></p><button class="b pri" type="submit">Save proposal</button></form>`
        : `<div class="doc"><p>${escapeHtml(p.intro)}</p><h3>Steps</h3><ol>${p.steps
            .split('\n')
            .filter(Boolean)
            .map((s) => `<li>${escapeHtml(s)}</li>`)
            .join('')}</ol>${items(p.items)}<p class="tot">Total <b>${money(invoiceTotal(p))}</b></p></div>`,
    )}<div>${box('Why this draft', `<ul class="chk">${p.why.map((w) => `<li>${icon('ok', 16)}${escapeHtml(w)}</li>`).join('')}</ul>${l.id ? pageLink('Open ' + escapeHtml(l.n), 'crm/' + l.id, 'more') : ''}`)}</div></div>`
  );
};

actions.pst = (v) => {
  const [i, s] = v.split('|'),
    p = app.db.props.find((x) => x.id === i);
  if (!need('proposals', s === 'Approved' || s === 'Sent' ? 3 : 2)) return;
  if (find('[data-form]')) readDocument();
  p.st = s;
  const l = app.db.leads.find((x) => x.id === p.lead);
  if (l)
    l.log.unshift({
      at: currentTime(),
      t: 'Proposal: ' + s,
      n: app.user.n,
    });
  log('Proposal set to ' + s, p.t, 'proposals');
  save();
  render();
  toast(
    s === 'Sent'
      ? isMailReady()
        ? 'The proposal is on its way'
        : 'Added to the outbox. It leaves when the mail server is connected.'
      : 'Proposal: ' + s,
  );
};

actions.pprint = (id) => {
  const p = app.db.props.find((x) => x.id === id);
  printDoc(
    p.t,
    `<p>${escapeHtml(p.intro)}</p><h2>Steps</h2><ol>${p.steps
      .split('\n')
      .filter(Boolean)
      .map((s) => `<li>${escapeHtml(s)}</li>`)
      .join(
        '',
      )}</ol><h2>Price</h2><table>${p.items.map((x) => `<tr><td>${escapeHtml(x.t)}${x.q > 1 ? ', ' + x.q : ''}</td><td>${money(x.q * x.r)}</td></tr>`).join('')}<tr><th>Total</th><th>${money(invoiceTotal(p))}</th></tr></table>`,
  );
};

views.tools = () => {
  const A = app.db.tools.filter((t) => t.k === 'Assessment'),
    S = app.db.tools.filter((t) => t.k === 'Savings'),
    y = (v) => Math.max(0, ((v.t * (v.a - v.b)) / 60) * v.w * v.c),
    c = app.db.settings.calc,
    ed = can('tools', 2);
  return (
    head(
      'Assessments and savings',
      'What visitors answered, and what they think their time is worth.',
      button('Export', 'csvtool', '', '', 'file'),
    ) +
    `<div class="g21">${box(
      'Readiness assessments',
      table(
        ['Visitor', 'Result', 'First answer', 'When'],
        A.map((t) => ({
          c: [
            `<b>${escapeHtml(t.who)}</b>`,
            escapeHtml(t.res),
            escapeHtml((t.ans || [])[0] || ''),
            timeAgo(t.at),
          ],
        })),
        'Nobody has finished the assessment yet.',
      ),
    )}${box(
      'Most time-consuming work',
      donut(countBy(A, (t) => (t.ans || ['Unknown'])[0]).slice(0, 5), {
        u: 'answers',
      }),
    )}</div>${box(
      'Savings estimates',
      table(
        [
          'Visitor',
          '>Tasks a week',
          '>Minutes now',
          '>Minutes with AI',
          '>Hourly cost',
          '>Yearly value',
          'When',
        ],
        S.map((t) => ({
          c: [
            `<b>${escapeHtml(t.who)}</b>`,
            t.v.t,
            t.v.a,
            t.v.b,
            money(t.v.c),
            `<b>${money(y(t.v))}</b>`,
            timeAgo(t.at),
          ],
        })),
        'Nobody has used the calculator yet.',
      ),
    )}${box(
      'Starting values in the calculator',
      `<form data-form="calc" class="fg">${field('Tasks per week', 't', c.t, {
        type: 'number',
      })}${field('Minutes per task today', 'a', c.a, {
        type: 'number',
      })}${field('Minutes with AI', 'b', c.b, {
        type: 'number',
      })}${field('Hourly staff cost', 'c', c.c, {
        type: 'number',
      })}${field('Working weeks', 'w', c.w, {
        type: 'number',
      })}${ed ? '<button class="b pri" type="submit">Save and publish</button>' : ''}</form>`,
    )}`
  );
};

actions.csvtool = () =>
  downloadCsv(
    'assessments-and-savings',
    ['Type', 'Visitor', 'Result', 'Answers', 'When'],
    app.db.tools.map((t) => [
      t.k,
      t.who,
      t.res || '',
      t.ans ? t.ans.join('; ') : JSON.stringify(t.v),
      new Date(t.at).toISOString(),
    ]),
  );

views.bookings = () => {
  const w = app.view.bw || 0,
    s = new Date();
  s.setHours(0, 0, 0, 0);
  s.setDate(s.getDate() - s.getDay() + 1 + w * 7);
  const D = [0, 1, 2, 3, 4, 5].map((i) => new Date(+s + i * DAY)),
    B = [...app.db.books].sort((a, b) => a.at - b.at),
    h = app.db.settings.hours,
    ed = can('bookings', 2);
  return (
    head(
      'Bookings',
      'Meetings chosen on the website, in your own time zone.',
      ed ? button('Add a meeting', 'badd', '', 'pri', 'plus') : '',
    ) +
    box(
      formatDate(D[0], {
        month: 'long',
        day: 'numeric',
      }) +
        ' to ' +
        formatDate(D[5], {
          month: 'long',
          day: 'numeric',
        }),
      `<div class="wk">${D.map(
        (d) =>
          `<section class="${isoDay(+d) === isoDay(currentTime()) ? 'td' : ''}"><h3>${d.toLocaleDateString(
            'en-US',
            {
              weekday: 'short',
            },
          )} <b>${d.getDate()}</b></h3>${
            B.filter((b) => isoDay(b.at) === isoDay(+d))
              .map(
                (b) =>
                  `<button type="button" class="bk ${b.st}" data-a="bopen" data-v="${b.id}"><b>${formatTime(b.at)}</b>${escapeHtml(b.n)}<small>${escapeHtml(b.k)}</small></button>`,
              )
              .join('') || '<p>Free</p>'
          }</section>`,
      ).join('')}</div>`,
      `<div class="row">${button('Earlier', 'bw', w - 1, 'sm')}${button('This week', 'bw', 0, 'sm')}${button('Later', 'bw', w + 1, 'sm')}</div>`,
    ) +
    `<div class="g21">${box(
      'Coming up',
      table(
        ['When', 'Person', 'Meeting', 'Status'],
        B.filter((b) => b.at > currentTime() - DAY).map((b) => ({
          c: [
            `<b>${formatDateTime(b.at)}</b>`,
            escapeHtml(b.n) + '<small>' + escapeHtml(b.em) + '</small>',
            escapeHtml(b.k),
            statusTag(b.st) +
              (ed && b.st === 'Waiting' ? button('Confirm', 'bst', b.id + '|Confirmed', 'sm pri') : ''),
          ],
        })),
        'No meetings yet.',
      ),
    )}${box('Hours visitors can choose', `<form data-form="hours">${field('Days', 'days', h.days)}${field('From', 'from', h.from)}${field('To', 'to', h.to)}${field('Time zone', 'zone', h.zone)}${ed ? '<button class="b pri" type="submit">Save hours</button>' : ''}</form>`)}</div>`
  );
};

actions.bw = (v) => {
  app.view.bw = +v;
  render();
};

actions.bst = (v) => {
  if (!need('bookings')) return;
  const [i, s] = v.split('|'),
    b = app.db.books.find((x) => x.id === i);
  b.st = s;
  log('Meeting ' + s.toLowerCase(), b.n, 'bookings');
  save();
  closeModal();
  render();
  toast('Meeting ' + s.toLowerCase());
};

actions.bopen = (id) => {
  const b = app.db.books.find((x) => x.id === id),
    ed = can('bookings', 2);
  modal(
    b.n,
    `<p>${escapeHtml(b.k)}, ${b.min} minutes<br>${formatDateTime(b.at)}<br>${escapeHtml(b.em)}</p>${statusTag(b.st)}${
      ed
        ? field('Move to', 'at', inputDateTime(b.at), {
            type: 'datetime-local',
          }) +
          `<div class="row">${button('Confirm', 'bst', id + '|Confirmed', 'pri')}${button('Cancel meeting', 'bst', id + '|Cancelled')}</div>`
        : ''
    }`,
    ed
      ? () => {
          const t = +new Date(modalValues().at);
          if (!t) return false;
          b.at = t;
          log('Moved a meeting', b.n, 'bookings');
          save();
          render();
          return true;
        }
      : null,
    ed ? 'Save new time' : '',
  );
};

actions.badd = () =>
  need('bookings') &&
  modal(
    'Add a meeting',
    field('Person', 'n', '') +
      field('Email', 'em', '', {
        type: 'email',
      }) +
      field('Meeting', 'k', 'AI readiness assessment', {
        opts: ['AI readiness assessment', 'Personalized demo', 'Client review'],
      }) +
      field('When', 'at', inputDateTime(currentTime() + DAY), {
        type: 'datetime-local',
      }),
    () => {
      const v = modalValues();
      if (!v.n.trim()) return (toast('Please enter a name', 'bad'), false);
      app.db.books.push({
        id: newId('B'),
        n: v.n,
        em: v.em,
        k: v.k,
        at: +new Date(v.at),
        st: 'Confirmed',
        min: 30,
      });
      log('Added a meeting', v.n, 'bookings');
      save();
      render();
      return true;
    },
    'Add',
  );
