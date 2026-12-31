import { barList, columnChart, donut, heatMap, lineChart, spark, worldMap } from '../charts';
import {
  DAY,
  currentTime,
  escapeHtml,
  formatDate,
  formatDuration,
  formatNumber,
  formatPercent,
  isoDay,
  money,
  timeAgo,
} from '../format';
import { icon } from '../icons';
import { can } from '../permissions';
import { printDoc } from '../print';
import {
  clientOf,
  countBy,
  invoiceStatus,
  invoiceTotal,
  pageName,
  sessions,
  totalSeconds,
  userOf,
  visitsInRange,
} from '../records';
import { actions, views } from '../registry';
import { encodePath } from '../router';
import { render } from '../shell';
import { app } from '../state';
import { log, save } from '../store';
import { avatar, box, button, field, head, modal, modalValues, pageLink, table, tag } from '../ui';

export const rangeButtons = () =>
  `<div class="seg" role="group" aria-label="Date range">${[
    [7, '7 days'],
    [30, '30 days'],
    [90, '90 days'],
  ]
    .map(
      ([d, t]) =>
        `<button type="button" data-a="rng" data-v="${d}" aria-pressed="${app.range === d}">${t}</button>`,
    )
    .join('')}</div>`;

actions.rng = (v) => {
  app.range = +v;
  render();
};

export const countByDay = (d, off, f) => {
  const n = d > 45 ? Math.ceil(d / 7) : d,
    w = d > 45 ? 7 : 1,
    v = Array(n).fill(0),
    e = currentTime() - off * d * DAY;
  for (const s of visitsInRange(d, off)) {
    const i = n - 1 - Math.floor((e - s.at) / (DAY * w));
    if (i >= 0) v[i] += f(s);
  }
  return {
    v,
    l: v.map((_, i) =>
      formatDate(e - (n - 1 - i) * w * DAY, {
        month: 'short',
        day: 'numeric',
      }),
    ),
  };
};

export const numberCard = (t, v, a, b, sp, p) => {
  const c = b ? (a - b) / b : 0;
  return `<a class="kpi" data-a="go" data-v="${p}" href="#/${p}"><span>${t}</span><b>${v}</b><em class="${c >= 0 ? 'up' : 'dn'}">${b ? `${icon(c >= 0 ? 'up' : 'down', 14)}${formatPercent(Math.abs(c))}<small> against the ${app.range} days before</small>` : '<small>No earlier data</small>'}</em>${sp ? spark(sp) : ''}</a>`;
};

export const score = (l) => {
  const s = sessions().find((x) => x.id === l.ses),
    w = [];
  let n = 10;
  if (l.q && l.q.length > 30) {
    n += 12;
    w.push('Described a real task');
  }
  if (l.co) {
    n += 6;
    w.push('Gave a company name');
  }
  if (s) {
    const t = totalSeconds(s);
    if (t > 150) {
      n += 20;
      w.push('Spent ' + formatDuration(t) + ' on the website');
    }
    if (s.pages.some((p) => /calculator|assessment|book/.test(p.p))) {
      n += 20;
      w.push('Used the calculator, the assessment or the booking page');
    }
  }
  if (l.src === 'Booking') {
    n += 20;
    w.push('Asked for a meeting');
  }
  if (l.log.length > 1) {
    n += 5;
    w.push('Already in conversation');
  }
  return {
    n: Math.min(98, n),
    w,
  };
};

export const interestTag = (n) =>
  tag(
    n >= 60 ? 'Hot ' + n : n >= 40 ? 'Warm ' + n : 'Cool ' + n,
    n >= 60 ? 'bad' : n >= 40 ? 'warn' : 'mute',
  );
export const live = () => sessions().filter((s) => s.live);

export const monthly = () => {
  const L = [],
    V = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() - i);
    L.push(
      d.toLocaleDateString('en-US', {
        month: 'short',
      }),
    );
    V.push(
      app.db.invoices
        .filter(
          (x) =>
            x.paid &&
            new Date(x.paid).getMonth() === d.getMonth() &&
            new Date(x.paid).getFullYear() === d.getFullYear(),
        )
        .reduce((a, x) => a + invoiceTotal(x), 0),
    );
  }
  return {
    L,
    V,
  };
};

export const pendingApprovals = () => [
  ...app.db.posts
    .filter((p) => p.st === 'review' && p.on)
    .map((p) => ({
      t: p.t,
      k: 'Article',
      by: p.by,
      at: p.at,
      p: 'journal/' + p.id,
      m: 'journal',
    })),
  ...app.db.props
    .filter((p) => p.st === 'Needs review')
    .map((p) => ({
      t: p.t,
      k: 'Proposal',
      by: p.by,
      at: p.at,
      p: 'proposals/' + p.id,
      m: 'proposals',
    })),
  ...Object.keys(app.db.cms.draft)
    .filter((k) => Object.keys(app.db.cms.draft[k]).length)
    .map((k) => ({
      t: k === '*' ? 'Header and footer' : pageName(k),
      k: 'Page changes',
      by: 'Editor',
      at: app.db.cms.dAt || currentTime(),
      p: 'pages/' + encodePath(k === '*' ? '/' : k),
      m: 'pages',
    })),
];

views.home = () => {
  const A = visitsInRange(app.range),
    B = visitsInRange(app.range, 1),
    d = countByDay(app.range, 0, () => 1),
    e = countByDay(app.range, 1, () => 1),
    m = monthly(),
    lv = live(),
    nl = app.db.leads.filter((l) => l.at > currentTime() - app.range * DAY),
    ol = app.db.leads.filter(
      (l) => l.at <= currentTime() - app.range * DAY && l.at > currentTime() - 2 * app.range * DAY,
    ),
    avg = (L) => (L.length ? L.reduce((a, s) => a + totalSeconds(s), 0) / L.length : 0),
    late = app.db.leads.filter(
      (l) => l.next && l.next <= isoDay(currentTime()) && !['Won', 'Lost'].includes(l.st),
    ),
    od = app.db.invoices.filter((i) => invoiceStatus(i) === 'Overdue'),
    h = new Date().getHours();
  const paid = app.db.invoices
      .filter((i) => i.paid > currentTime() - app.range * DAY)
      .reduce((a, i) => a + invoiceTotal(i), 0),
    pb = app.db.invoices
      .filter(
        (i) =>
          i.paid && i.paid <= currentTime() - app.range * DAY && i.paid > currentTime() - 2 * app.range * DAY,
      )
      .reduce((a, i) => a + invoiceTotal(i), 0);
  const todo = [
    ...(can('approve')
      ? pendingApprovals()
          .slice(0, 3)
          .map((p) => [p.k + ' waiting for approval', p.t, p.p, 'warn'])
      : []),
    ...(can('crm')
      ? late
          .slice(0, 3)
          .map((l) => [
            'Follow up ' + (l.next < isoDay(currentTime()) ? 'overdue' : 'today'),
            l.n + ', ' + l.co,
            'crm/' + l.id,
            l.next < isoDay(currentTime()) ? 'bad' : 'blue',
          ])
      : []),
    ...(can('invoices')
      ? od
          .slice(0, 2)
          .map((i) => ['Invoice overdue', i.no + ', ' + clientOf(i.cl).n, 'invoices/' + i.id, 'bad'])
      : []),
    ...(can('nair') && app.db.miss.length
      ? [['Nair could not answer', app.db.miss[0].q, 'nair/miss', 'blue']]
      : []),
  ];
  return (
    head(
      `Good ${h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening'}, ${escapeHtml(app.user.n.split(' ')[0])}`,
      `${A.length} visits, ${nl.length} new enquiries and ${lv.length} ${lv.length === 1 ? 'person' : 'people'} on the website right now.`,
      rangeButtons() + button('Report', 'report', '', '', 'file'),
    ) +
    `<div class="kpis">${numberCard('Visits', formatNumber(A.length), A.length, B.length, d.v, 'traffic')}${numberCard('Average time on site', formatDuration(avg(A)), avg(A), avg(B), countByDay(app.range, 0, totalSeconds).v, 'urls')}${can('crm') ? numberCard('New enquiries', nl.length, nl.length, ol.length, null, 'crm') : ''}${can('invoices') ? numberCard('Money received', money(paid), paid, pb, m.V, 'invoices') : ''}</div>
<div class="g21">${box(
      'Visits',
      lineChart(
        [
          {
            n: 'This period',
            v: d.v,
          },
          {
            n: 'Period before',
            v: e.v,
            c: '#7E8CA6',
            d: 1,
          },
        ],
        d.l,
        {
          label: 'Visits over time',
          h: 330,
        },
      ),
      pageLink('Open traffic', 'traffic', 'more'),
    )}${box(
      'Needs your attention',
      todo.length
        ? `<ul class="todo">${todo
            .slice(0, 6)
            .map(
              (t) =>
                `<li data-a="go" data-v="${t[2]}" class="cl" tabindex="0"><i class="${t[3]}"></i><span><b>${escapeHtml(t[0])}</b>${escapeHtml(t[1])}</span>${icon('right', 16)}</li>`,
            )
            .join('')}</ul>`
        : '<p class="empty">Everything is done. Nothing is waiting for you.</p>',
    )}</div>
<div class="g21">${box(
      'On the website now',
      worldMap(
        lv
          .filter((s) => s.c[2] != null)
          .map((s) => ({
            la: s.c[2],
            lo: s.c[3],
            live: 1,
            n: s.c[0] + ', ' + pageName(s.pages[s.pages.length - 1].p),
            p: 'sessions/' + s.id,
          })),
      ),
      `<span class="lv"><i></i>${lv.length} live</span>`,
    )}${box(
      'Where visitors come from',
      donut(countBy(A, (s) => s.src).slice(0, 5), {
        u: 'visits',
        label: 'Traffic sources',
      }),
    )}</div>
<div class="g2">${box(
      'Most opened pages',
      barList(
        countBy(
          A.flatMap((s) => s.pages),
          (p) => p.p,
        )
          .slice(0, 6)
          .map((x) => ({
            n: pageName(x.n),
            v: x.v,
            p: 'urls/' + encodePath(x.n),
          })),
      ),
      pageLink('All pages', 'urls', 'more'),
    )}${
      can('invoices')
        ? box(
            'Money received by month',
            columnChart(
              [
                {
                  n: 'Received',
                  v: m.V,
                },
              ],
              m.L,
              {
                f: (v) => money(v),
                w: 560,
              },
            ),
            pageLink('Open invoices', 'invoices', 'more'),
          )
        : box('When people visit', heatMap(visitsByHour(A)))
    }</div>
<div class="g2">${
      can('audit')
        ? box(
            'Latest activity',
            `<ul class="act">${app.db.audit
              .slice(0, 6)
              .map(
                (a) =>
                  `<li>${avatar(
                    userOf(a.u) || {
                      n: a.n,
                    },
                    30,
                  )}<span><b>${escapeHtml(a.n)}</b> ${escapeHtml(a.act.toLowerCase())} <b>${escapeHtml(a.tar)}</b><small>${timeAgo(a.at)}</small></span></li>`,
              )
              .join('')}</ul>`,
            pageLink('Activity log', 'audit', 'more'),
          )
        : ''
    }${can('crm') ? box('Goals this month', goals(m), can('settings', 2) ? button('Change goals', 'goals', '', 'sm') : '') : ''}</div>`
  );
};

export const visitsByHour = (A) => {
  const G = [...Array(7)].map(() => Array(24).fill(0));
  for (const s of A) {
    const d = new Date(s.at);
    G[d.getDay()][d.getHours()]++;
  }
  return G;
};

const goals = (m) => {
  const f = new Date();
  f.setDate(1);
  f.setHours(0, 0, 0, 0);
  const nl = app.db.leads.filter((l) => l.at >= +f).length,
    r = m.V[5];
  return [
    ['Enquiries', nl, app.db.goals.leads, formatNumber],
    ['Money received', r, app.db.goals.rev, money],
  ]
    .map(
      ([t, v, g, f]) =>
        `<div class="goal"><span>${t}<b>${f(v)} of ${f(g)}</b></span><em><i style="width:${Math.min(100, (v / g) * 100)}%"></i></em></div>`,
    )
    .join('');
};

actions.goals = () =>
  modal(
    'Goals this month',
    field('Enquiries', 'leads', app.db.goals.leads, {
      type: 'number',
    }) +
      field('Money received, US dollars', 'rev', app.db.goals.rev, {
        type: 'number',
      }),
    () => {
      const v = modalValues();
      app.db.goals = {
        leads: Math.max(1, +v.leads || 1),
        rev: Math.max(1, +v.rev || 1),
      };
      log('Changed goals', 'This month', 'home');
      save();
      render();
      return true;
    },
  );

actions.report = () => {
  const A = visitsInRange(app.range),
    t = countBy(
      A.flatMap((s) => s.pages),
      (p) => p.p,
    ).slice(0, 5),
    nl = app.db.leads.filter((l) => l.at > currentTime() - app.range * DAY);
  printDoc(
    'Website report, last ' + app.range + ' days',
    `<p>${formatDate(currentTime() - app.range * DAY)} to ${formatDate(currentTime())}</p><table><tr><td>Visits</td><td>${A.length}</td></tr><tr><td>Pages opened</td><td>${A.reduce((a, s) => a + s.pages.length, 0)}</td></tr><tr><td>Average time on site</td><td>${formatDuration(A.reduce((a, s) => a + totalSeconds(s), 0) / (A.length || 1))}</td></tr><tr><td>New enquiries</td><td>${nl.length}</td></tr></table><h2>Most opened pages</h2><table>${t.map((x) => `<tr><td>${escapeHtml(pageName(x.n))}</td><td>${x.v}</td></tr>`).join('')}</table><h2>New enquiries</h2><table>${nl.map((l) => `<tr><td>${escapeHtml(l.n)}, ${escapeHtml(l.co)}</td><td>${escapeHtml(l.st)}</td></tr>`).join('') || '<tr><td>None</td></tr>'}</table>${app.db.sample ? '<p>This report includes sample data.</p>' : ''}`,
  );
};

views.approve = () => {
  const P = pendingApprovals().filter((p) => can(p.m));
  return (
    head('Approvals', 'Everything that waits for a yes before visitors or clients can see it.') +
    box(
      '',
      table(
        ['What', 'Type', 'From', 'Waiting since'],
        P.map((p) => ({
          p: p.p,
          c: [`<b>${escapeHtml(p.t)}</b>`, escapeHtml(p.k), escapeHtml(p.by), timeAgo(p.at)],
        })),
        'Nothing is waiting for approval.',
      ),
    )
  );
};
