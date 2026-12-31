import {
  CHART_COLOURS,
  barList,
  columnChart,
  donut,
  flowChart,
  heatMap,
  lineChart,
  worldMap,
} from '../charts';
import { find, findAll } from '../dom';
import {
  DAY,
  currentTime,
  escapeHtml,
  formatDateTime,
  formatDuration,
  formatNumber,
  formatPercent,
  isoDay,
  newId,
  timeAgo,
} from '../format';
import { icon } from '../icons';
import { can, need } from '../permissions';
import { PAGES, countBy, pageName, sessions, totalSeconds, visitsInRange } from '../records';
import { actions, views } from '../registry';
import { decodePath, encodePath, go } from '../router';
import { render } from '../shell';
import { app } from '../state';
import { log, save } from '../store';
import { box, button, downloadCsv, head, table } from '../ui';
import { countByDay, live, numberCard, rangeButtons, visitsByHour } from './dashboard';

const visitorName = (s) => (s.who ? escapeHtml(s.who) : `<code>${escapeHtml(s.id)}</code>`);
const visitTime = (s) => (s.live ? '<span class="lv"><i></i>Live</span>' : timeAgo(s.at));

views.sessions = (id) => {
  if (id) return visitView(id);
  const q = (app.view.sq || '').toLowerCase(),
    f = app.view.sf || 'All',
    A = visitsInRange(app.range).filter(
      (s) =>
        (f === 'All' ||
          (f === 'Live' && s.live) ||
          (f === 'Known people' && s.who) ||
          (f === 'Phone' && s.dev === 'Phone')) &&
        (!q || (s.id + ' ' + (s.who || '') + ' ' + s.c[0] + ' ' + s.c[1]).toLowerCase().includes(q)),
    ),
    lv = live(),
    n = app.view.sn || 25;
  return (
    head(
      'Live and sessions',
      'Everyone who agreed to be measured. Open a visit to see each step and watch the replay.',
      rangeButtons() + button('Export', 'csvses', '', '', 'file'),
    ) +
    box(
      'On the website now',
      `<div class="lvg">${
        lv
          .map((s) => {
            const p = s.pages[s.pages.length - 1];
            return `<a class="lvc" data-a="go" data-v="sessions/${s.id}" href="#/sessions/${s.id}"><span class="lv"><i></i>${s.smp ? 'Sample visitor' : 'Visitor'}</span><b>${visitorName(s)}</b><span>${escapeHtml(s.c[0])}, ${escapeHtml(s.dev)}</span><em>${escapeHtml(pageName(p.p))}</em><small>${s.pages.length} pages, ${formatDuration(totalSeconds(s))}</small></a>`;
          })
          .join('') ||
        '<p class="empty">Nobody is on the website at this moment. Open the website in another tab, accept cookies, and your visit appears here.</p>'
      }</div>`,
      `<a class="more" href="/" target="_blank" rel="noopener">Open the website${icon('ext', 15)}</a>`,
    ) +
    box(
      'All visits',
      `<div class="bar"><input type="search" id="sq" data-q="sq" value="${escapeHtml(app.view.sq || '')}" placeholder="Search a name, city or session ID" aria-label="Search visits"><div class="seg">${['All', 'Live', 'Known people', 'Phone'].map((x) => `<button type="button" data-a="sf" data-v="${x}" aria-pressed="${f === x}">${x}</button>`).join('')}</div><span class="mut">${formatNumber(A.length)} visits</span></div>` +
        table(
          ['Visitor', 'From', 'Device', 'First page', '>Pages', '>Time', 'When'],
          A.slice(0, n).map((s) => ({
            p: 'sessions/' + s.id,
            c: [
              `<b>${visitorName(s)}</b>`,
              escapeHtml(s.c[0]) + (s.c[1] ? ', ' + escapeHtml(s.c[1]) : ''),
              escapeHtml(s.dev),
              escapeHtml(pageName(s.pages[0].p)),
              s.pages.length,
              formatDuration(totalSeconds(s)),
              visitTime(s),
            ],
          })),
          'No visit matches that.',
        ) +
        (A.length > n ? `<p class="ctr">${button('Show more', 'smore')}</p>` : ''),
    )
  );
};

actions.sf = (v) => {
  app.view.sf = v;
  app.view.sn = 25;
  render();
};

actions.smore = () => {
  app.view.sn = (app.view.sn || 25) + 50;
  render();
};

actions.csvses = () =>
  downloadCsv(
    'sessions',
    ['Session', 'Name', 'City', 'Country', 'Device', 'Source', 'Pages', 'Seconds', 'Time'],
    visitsInRange(app.range).map((s) => [
      s.id,
      s.who || '',
      s.c[0],
      s.c[1],
      s.dev,
      s.src,
      s.pages.length,
      totalSeconds(s),
      new Date(s.at).toISOString(),
    ]),
  );

function visitView(id) {
  const s = sessions().find((x) => x.id === id);
  if (!s) return missingView('This visit is no longer stored.', 'sessions');
  const T = totalSeconds(s),
    same = sessions().filter((x) => (s.who ? x.who === s.who : x.id === s.id)),
    lead = s.lead ? app.db.leads.find((l) => l.id === s.lead) : app.db.leads.find((l) => l.ses === s.id),
    all = s.pages.flatMap((p, i) =>
      p.acts.map((a) => ({
        ...a,
        i,
      })),
    ),
    v = s.visits || same.length || 1;
  let c = 0;
  const ev = s.pages.flatMap((p) => {
    const b = c;
    c += p.s;
    return [
      {
        t: b,
        k: 'Opened ' + pageName(p.p),
        m: 1,
      },
      ...p.acts.map((a) => ({
        t: b + a.t,
        k: /^Used/.test(a.l) ? a.l : 'Clicked “' + a.l + '”',
      })),
    ];
  });
  return (
    head(
      s.who ? escapeHtml(s.who) : 'Visit ' + escapeHtml(s.id),
      `${escapeHtml(s.c[0])}${s.c[1] ? ', ' + escapeHtml(s.c[1]) : ''}. ${escapeHtml(s.dev)}, ${escapeHtml(s.br)}. Came from ${escapeHtml(s.src)}. ${s.live ? 'On the website now.' : formatDateTime(s.at)}`,
      lead
        ? button('Open follow-up', 'push', 'crm/' + lead.id, 'pri')
        : can('crm', 2)
          ? button('Add to follow-ups', 's2l', s.id, 'pri')
          : '',
    ) +
    `<div class="kpis sm"><div class="kpi"><span>Visits so far</span><b>${v}</b></div><div class="kpi"><span>Time on this visit</span><b>${formatDuration(T)}</b></div><div class="kpi"><span>Pages opened</span><b>${s.pages.length}</b></div><div class="kpi"><span>Clicks and actions</span><b>${all.length}</b></div></div>
<div class="g21">${box('Replay', `<div class="rp"><div class="rpv"><div class="rps"><iframe title="Replay of the page" tabindex="-1" aria-hidden="true"></iframe><svg class="cur" width="26" height="30" viewBox="0 0 26 30"><path d="M3 2l19 13-9 2-5 9z" fill="#E30613" stroke="#fff" stroke-width="2"/></svg></div><p class="rpu"></p></div><div class="rpc"><button type="button" class="b pri" data-a="rpp" aria-label="Play or pause">${icon('play', 18)}</button><input type="range" min="0" max="${Math.max(1, Math.round(T * 10))}" value="0" class="rpt" aria-label="Replay position"><span class="rpn">0:00</span><div class="seg">${[1, 4, 8].map((x) => `<button type="button" data-a="rpx" data-v="${x}" aria-pressed="${x === (app.view.spd || 4)}">${x}×</button>`).join('')}</div></div></div><p class="mut">A simplified replay rebuilt from pages, scrolling and clicks. Anything typed into a form is masked.</p>`)}${box(
      'Step by step',
      `<ol class="tl">${ev
        .slice(0, 60)
        .map(
          (e) =>
            `<li class="${e.m ? 'm' : ''}" data-a="rpj" data-v="${e.t}"><time>${clock(e.t)}</time>${escapeHtml(e.k)}</li>`,
        )
        .join('')}</ol>`,
      '',
      'scr',
    )}</div>
<div class="g2">${box(
      'Time on each page',
      barList(
        s.pages.map((p, i) => ({
          n: i + 1 + '. ' + pageName(p.p),
          v: p.s,
          p: 'urls/' + encodePath(p.p),
        })),
        {
          f: formatDuration,
        },
      ),
    )}${box(
      'Actions during the visit',
      lineChart(
        [
          {
            n: 'Actions',
            v: actionsOverTime(ev, T),
          },
        ],
        actionsOverTime(ev, T).map((_, i) => clock((i * T) / 12)),
        {
          w: 560,
        },
      ),
    )}</div>${
      same.length > 1
        ? box(
            'Other visits by this person',
            table(
              ['Visit', 'First page', '>Pages', '>Time', 'When'],
              same
                .filter((x) => x.id !== id)
                .map((x) => ({
                  p: 'sessions/' + x.id,
                  c: [
                    `<code>${x.id}</code>`,
                    escapeHtml(pageName(x.pages[0].p)),
                    x.pages.length,
                    formatDuration(totalSeconds(x)),
                    visitTime(x),
                  ],
                })),
            ),
          )
        : ''
    }`
  );
}

const clock = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');

const actionsOverTime = (ev, T) => {
  const v = Array(12).fill(0);
  ev.forEach((e) => v[Math.min(11, Math.floor((e.t / (T || 1)) * 12))]++);
  return v;
};

actions.s2l = (id) => {
  if (!need('crm')) return;
  const s = sessions().find((x) => x.id === id),
    l = {
      id: newId('L'),
      n: 'Visitor ' + id,
      co: '',
      em: '',
      ph: '',
      q: 'Opened ' + pageName(s.pages[0].p),
      st: 'New',
      pg: s.pages[0].p,
      next: isoDay(currentTime() + DAY),
      val: 0,
      at: currentTime(),
      by: app.user.id,
      src: 'Session',
      ses: id,
      log: [
        {
          at: currentTime(),
          t: 'Added from the session list',
          n: app.user.n,
        },
      ],
    };
  app.db.leads.unshift(l);
  log('Added to follow-ups', l.n, 'crm');
  save();
  go('crm/' + l.id, 'push');
};

export function replay(s) {
  const box_ = find('.rpv'),
    st = find('.rps'),
    fr = find('.rps iframe'),
    cu = find('.cur'),
    rg = find('.rpt'),
    nm = find('.rpn'),
    u = find('.rpu');
  if (!st) return;
  const T = totalSeconds(s);
  let on = false,
    t = 0,
    pi = -1,
    lt = 0,
    al = 1;
  const fit = () => {
    const k = box_.clientWidth / 1440;
    st.style.transform = `scale(${k})`;
    box_.style.height = 900 * k + 'px';
  };
  fit();
  const show = () => {
    let b = 0,
      i = 0;
    while (i < s.pages.length - 1 && t >= b + s.pages[i].s) {
      b += s.pages[i].s;
      i++;
    }
    const p = s.pages[i],
      q = t - b;
    if (i !== pi) {
      pi = i;
      u.textContent = pageName(p.p) + '  ' + p.p;
      fr.src = p.p + (p.p.includes('?') ? '&' : '?') + 'cms=replay';
    }
    const A = p.acts,
      n = A.findIndex((a) => a.t > q),
      a = n < 0 ? A[A.length - 1] : A[n - 1],
      z = n < 0 ? null : A[n],
      k = a && z ? Math.min(1, Math.max(0, (q - a.t) / (z.t - a.t))) : 1,
      e = k * k * (3 - 2 * k),
      x =
        z && a
          ? a.x + (z.x - a.x) * e
          : (
              a ||
              z || {
                x: 50,
              }
            ).x,
      y =
        z && a
          ? a.y + (z.y - a.y) * e
          : (
              a ||
              z || {
                y: 45,
              }
            ).y;
    cu.style.transform = `translate(${x * 14.4}px,${y * 9}px)`;
    cu.classList.toggle(
      'hit',
      A.some((a) => Math.abs(a.t - q) < 0.6),
    );
    try {
      const d = fr.contentDocument,
        h = d && d.scrollingElement;
      if (h) h.scrollTop = ((h.scrollHeight - 900) * Math.min(1, q / p.s) * p.sc) / 100;
    } catch (e) {}
    rg.value = t * 10;
    nm.textContent = clock(t) + ' of ' + clock(T);
  };
  const loop = (n) => {
      if (!al || !st.isConnected) return;
      if (on) {
        t = Math.min(T, t + ((n - lt) / 1000) * (app.view.spd || 4));
        show();
        if (t >= T) tog();
      }
      lt = n;
      requestAnimationFrame(loop);
    },
    tog = () => {
      if (!on && t >= T) t = 0;
      on = !on;
      const b = find('[data-a=rpp]');
      if (b) b.innerHTML = icon(on ? 'pause' : 'play', 18);
    };
  requestAnimationFrame((n) => {
    lt = n;
    requestAnimationFrame(loop);
  });
  actions.rpp = tog;
  actions.rpj = (v) => {
    t = +v;
    show();
  };
  actions.rpx = (v, el) => {
    app.view.spd = +v;
    findAll('[data-a=rpx]').forEach((b) => b.setAttribute('aria-pressed', b === el));
  };
  rg.oninput = () => {
    t = rg.value / 10;
    show();
  };
  show();
  app.timers.push(() => {
    al = 0;
  });
  const ro = new ResizeObserver(fit);
  ro.observe(box_);
  app.timers.push(() => ro.disconnect());
}

export const missingView = (t, p) => head('Not found', t) + button('Go back', 'go', p, 'pri');

const places = (A) => {
  const o = {};
  for (const s of A)
    if (s.c[2] != null)
      (o[s.c[0]] = o[s.c[0]] || {
        la: s.c[2],
        lo: s.c[3],
        k: 0,
      }).k++;
  return Object.entries(o).map(([n, x]) => ({
    la: x.la,
    lo: x.lo,
    n: n + ': ' + x.k + ' visits',
    r: 4 + Math.sqrt(x.k) * 1.6,
  }));
};

views.traffic = () => {
  const A = visitsInRange(app.range),
    B = visitsInRange(app.range, 1),
    d = countByDay(app.range, 0, () => 1),
    pv = countByDay(app.range, 0, (s) => s.pages.length),
    bounce = (L) => L.filter((s) => s.pages.length === 1).length / (L.length || 1),
    ph = countByDay(app.range, 0, (s) => (s.dev === 'Phone' ? 1 : 0)),
    dk = countByDay(app.range, 0, (s) => (s.dev !== 'Phone' ? 1 : 0)),
    vis = new Set(A.map((s) => s.who || s.id)).size,
    saw = (re) => A.filter((s) => s.pages.some((p) => re.test(p.p))).length,
    F = [
      ['Visited the website', A.length],
      ['Opened a service', saw(/services/)],
      ['Used a tool or opened booking', saw(/calculator|assessment|book|help/)],
      ['Reached contact or booking', saw(/book|contact/)],
      ['Sent an enquiry', app.db.leads.filter((l) => l.at > currentTime() - app.range * DAY).length],
    ];
  return (
    head(
      'Visitors and traffic',
      'Who came, from where, and what they did next.',
      rangeButtons() + button('Export', 'csvtr', '', '', 'file'),
    ) +
    `<div class="kpis">${numberCard('Visits', formatNumber(A.length), A.length, B.length, d.v, 'sessions')}${numberCard('Visitors', formatNumber(vis), vis, new Set(B.map((s) => s.who || s.id)).size, null, 'sessions')}${numberCard(
      'Pages opened',
      formatNumber(pv.v.reduce((a, b) => a + b, 0)),
      pv.v.reduce((a, b) => a + b, 0),
      B.reduce((a, s) => a + s.pages.length, 0),
      pv.v,
      'urls',
    )}${numberCard('Left after one page', formatPercent(bounce(A)), bounce(A), bounce(B), null, 'urls')}</div>
${box(
  'Visits and pages opened',
  lineChart(
    [
      {
        n: 'Pages opened',
        v: pv.v,
      },
      {
        n: 'Visits',
        v: d.v,
      },
    ],
    d.l,
    {
      w: 1120,
      h: 270,
    },
  ),
)}
<div class="g3">${box(
      'Source',
      donut(
        countBy(A, (s) => s.src),
        {
          u: 'visits',
        },
      ),
    )}${box(
      'Device',
      donut(
        countBy(A, (s) => s.dev),
        {
          u: 'visits',
        },
      ),
    )}${box(
      'Browser',
      donut(
        countBy(A, (s) => s.br),
        {
          u: 'visits',
        },
      ),
    )}</div>
<div class="g21">${box('Places, estimated from the time zone', worldMap(places(A)))}${box('Top places', barList(countBy(A, (s) => s.c[0]).slice(0, 8)))}</div>
${box('Where they go next', flowChart(A.map((s) => s.pages.map((p) => pageName(p.p)))), '<span class="mut">First three pages of every visit</span>')}
<div class="g2">${box('From visit to enquiry', `<div class="fun">${F.map(([n, v], i) => `<div><span>${n}</span><em><i style="width:${Math.max(1.5, (v / (F[0][1] || 1)) * 100)}%"></i></em><b>${formatNumber(v)}</b><small>${i ? formatPercent(v / (F[0][1] || 1)) : ''}</small></div>`).join('')}</div>`)}${box('When people visit', heatMap(visitsByHour(A)))}</div>
${box(
  'Phone and desktop',
  columnChart(
    [
      {
        n: 'Desktop and tablet',
        v: dk.v,
      },
      {
        n: 'Phone',
        v: ph.v,
        c: '#8DB4F7',
      },
    ],
    d.l,
    {
      w: 1120,
    },
  ),
)}`
  );
};

actions.csvtr = () => {
  const d = countByDay(app.range, 0, () => 1),
    p = countByDay(app.range, 0, (s) => s.pages.length);
  downloadCsv(
    'traffic',
    ['Period', 'Visits', 'Pages'],
    d.l.map((l, i) => [l, d.v[i], p.v[i]]),
  );
};

const timeByPage = (A) => {
  const o = {};
  for (const s of A)
    s.pages.forEach((p, i) => {
      const u =
        o[p.p] ||
        (o[p.p] = {
          p: p.p,
          n: 0,
          t: 0,
          sc: 0,
          w: new Set(),
          out: 0,
          ent: 0,
        });
      u.n++;
      u.t += p.s;
      u.sc += p.sc;
      u.w.add(s.who || s.id);
      if (i === s.pages.length - 1) u.out++;
      if (!i) u.ent++;
    });
  return Object.values(o);
};

views.urls = (id) => {
  if (id) return pageTimeView(decodePath(id));
  const k = app.view.uk || 't',
    U = timeByPage(visitsInRange(app.range)).sort((a, b) =>
      k === 'a' ? b.t / b.n - a.t / a.n : b[k] - a[k],
    ),
    q = (app.view.uq || '').toLowerCase(),
    L = U.filter((u) => !q || (pageName(u.p) + u.p).toLowerCase().includes(q));
  return (
    head(
      'Time on pages',
      'Which addresses hold attention, and who read them.',
      rangeButtons() + button('Export', 'csvurl', '', '', 'file'),
    ) +
    `<div class="g2">${box(
      'Total hours read',
      barList(
        [...U]
          .sort((a, b) => b.t - a.t)
          .slice(0, 8)
          .map((u) => ({
            n: pageName(u.p),
            v: u.t,
            p: 'urls/' + encodePath(u.p),
          })),
        {
          f: (v) => (v / 3600).toFixed(1) + ' h',
        },
      ),
    )}${box(
      'Longest average stay',
      barList(
        [...U]
          .sort((a, b) => b.t / b.n - a.t / a.n)
          .slice(0, 8)
          .map((u) => ({
            n: pageName(u.p),
            v: u.t / u.n,
            p: 'urls/' + encodePath(u.p),
            c: '#0D2A6B',
          })),
        {
          f: formatDuration,
        },
      ),
    )}</div>` +
    box(
      'All addresses',
      `<div class="bar"><input type="search" id="uq" data-q="uq" value="${escapeHtml(app.view.uq || '')}" placeholder="Search a page" aria-label="Search pages"><div class="seg">${[
        ['t', 'Total time'],
        ['a', 'Average'],
        ['n', 'Opens'],
      ]
        .map(
          (x) =>
            `<button type="button" data-a="uk" data-v="${x[0]}" aria-pressed="${k === x[0]}">${x[1]}</button>`,
        )
        .join('')}</div></div>` +
        table(
          ['Page', '>Opens', '>People', '>Total time', '>Average', '>Read to', '>Left here'],
          L.map((u) => ({
            p: 'urls/' + encodePath(u.p),
            c: [
              `<b>${escapeHtml(pageName(u.p))}</b><small>${escapeHtml(u.p)}</small>`,
              formatNumber(u.n),
              formatNumber(u.w.size),
              (u.t / 3600).toFixed(1) + ' h',
              formatDuration(u.t / u.n),
              Math.round(u.sc / u.n) + '%',
              formatPercent(u.out / u.n),
            ],
          })),
        ),
    )
  );
};

actions.uk = (v) => {
  app.view.uk = v;
  render();
};

actions.csvurl = () =>
  downloadCsv(
    'page-time',
    ['Page', 'Address', 'Opens', 'People', 'Seconds', 'Average seconds'],
    timeByPage(visitsInRange(app.range)).map((u) => [
      pageName(u.p),
      u.p,
      u.n,
      u.w.size,
      u.t,
      Math.round(u.t / u.n),
    ]),
  );

function pageTimeView(p) {
  const A = visitsInRange(app.range).filter((s) => s.pages.some((x) => x.p === p)),
    u = timeByPage(A).find((x) => x.p === p);
  if (!u)
    return (
      head(escapeHtml(pageName(p)), escapeHtml(p), rangeButtons()) +
      box('', '<p class="empty">Nobody opened this page in this period.</p>')
    );
  const d = countByDay(app.range, 0, (s) => s.pages.filter((x) => x.p === p).length),
    nx = {},
    pv = {};
  A.forEach((s) =>
    s.pages.forEach((x, i) => {
      if (x.p === p) {
        const n = s.pages[i + 1] ? pageName(s.pages[i + 1].p) : 'Left the site',
          b = i ? pageName(s.pages[i - 1].p) : 'Came straight here';
        nx[n] = (nx[n] || 0) + 1;
        pv[b] = (pv[b] || 0) + 1;
      }
    }),
  );
  const o = (x) =>
      Object.entries(x)
        .map(([n, v]) => ({
          n,
          v,
        }))
        .sort((a, b) => b.v - a.v)
        .slice(0, 6),
    dep = [25, 50, 75, 100].map((k) => ({
      n: 'Read ' + k + '% or more',
      v: A.flatMap((s) => s.pages.filter((x) => x.p === p && x.sc >= k)).length,
    }));
  return (
    head(
      escapeHtml(pageName(p)),
      escapeHtml(p),
      rangeButtons() +
        (can('pages', 2) && PAGES.some((x) => x[0] === p)
          ? button('Edit this page', 'push', 'pages/' + encodePath(p), 'pri')
          : ''),
    ) +
    `<div class="kpis sm"><div class="kpi"><span>Opens</span><b>${formatNumber(u.n)}</b></div><div class="kpi"><span>People</span><b>${formatNumber(u.w.size)}</b></div><div class="kpi"><span>Total time read</span><b>${(u.t / 3600).toFixed(1)} h</b></div><div class="kpi"><span>Average stay</span><b>${formatDuration(u.t / u.n)}</b></div></div>${box(
      'Opens',
      lineChart(
        [
          {
            n: 'Opens',
            v: d.v,
          },
        ],
        d.l,
        {
          w: 1120,
          h: 220,
        },
      ),
    )}<div class="g3">${box('Before this page', barList(o(pv)))}${box('After this page', barList(o(nx)))}${box('How far they read', barList(dep))}</div>${box(
      'Who read it',
      table(
        ['Visitor', 'From', '>Time here', '>Read to', 'When'],
        A.slice()
          .sort(
            (a, b) =>
              Math.max(...b.pages.filter((x) => x.p === p).map((x) => x.s)) -
              Math.max(...a.pages.filter((x) => x.p === p).map((x) => x.s)),
          )
          .slice(0, 30)
          .map((s) => {
            const x = s.pages.filter((x) => x.p === p),
              t = x.reduce((a, b) => a + b.s, 0);
            return {
              p: 'sessions/' + s.id,
              c: [
                `<b>${visitorName(s)}</b>`,
                escapeHtml(s.c[0]),
                formatDuration(t),
                Math.max(...x.map((y) => y.sc)) + '%',
                visitTime(s),
              ],
            };
          }),
      ),
      '<span class="mut">Longest first</span>',
    )}`
  );
}

views.forms = () => {
  const real = app.db.forms;
  const N = Object.keys(real).map((n) => {
    const s = [0, 0, []],
      r = real[n];
    return {
      n,
      a: s[0] + r.start,
      b: s[1] + r.sent,
      f: s[2],
      last: {},
    };
  });
  return (
    head('Forms', 'How many people start a form, how many finish, and where they stop.') +
    (N.length
      ? `<div class="g2">${N.map((f) => {
          const w = f.f.map((x, i) =>
            Math.round(((f.a - f.b) * [0.1, 0.22, 0.44, 0.24][i]) / (f.f.length < 4 ? 0.76 : 1)),
          );
          return box(
            escapeHtml(f.n),
            `<div class="kpis sm two"><div class="kpi"><span>Started</span><b>${f.a}</b></div><div class="kpi"><span>Finished</span><b>${f.b}</b><em>${formatPercent(f.a ? f.b / f.a : 0)}</em></div></div>${
              f.f.length
                ? '<h3>Where people stopped</h3>' +
                  barList(
                    f.f.map((x, i) => ({
                      n: x,
                      v: w[i] + (f.last[x] || 0),
                      c: w[i] === Math.max(...w) ? '#E30613' : CHART_COLOURS[0],
                    })),
                  )
                : ''
            }`,
          );
        }).join('')}</div>`
      : box('', '<p class="empty">No form has been used yet.</p>'))
  );
};
