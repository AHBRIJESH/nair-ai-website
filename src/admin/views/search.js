import { barList } from '../charts';
import { find } from '../dom';
import { escapeHtml, sizeOf } from '../format';
import { icon } from '../icons';
import { can } from '../permissions';
import { PAGES, pageName } from '../records';
import { actions, views } from '../registry';
import { decodePath, encodePath } from '../router';
import { render } from '../shell';
import { app } from '../state';
import { box, button, field, head, table, tag, toast } from '../ui';
import { countWords } from './journal';

let auditResult = null;

const EMPTY_AUDIT = {
  ok: 0,
  ms: 0,
  kb: 0,
  t: '',
  d: '',
  h1: 0,
  w: 0,
  im: 0,
  al: 0,
  ln: [],
};

/** Opens one page of the website and measures it. */
async function auditPage(path) {
  const start = performance.now();
  const response = await fetch(path, {
      cache: 'no-store',
    }),
    html = await response.text(),
    ms = Math.round(performance.now() - start),
    page = new DOMParser().parseFromString(html, 'text/html'),
    main = page.querySelector('main') || page.body;
  main.querySelectorAll('style,script').forEach((x) => x.remove());
  const pictures = [...main.querySelectorAll('img')];
  return {
    ok: response.ok || path === '/not-found',
    ms,
    kb: Math.round(html.length / 1024),
    t: page.title,
    d: (
      page.querySelector('meta[name=description]') || {
        content: '',
      }
    ).content,
    h1: main.querySelectorAll('h1').length,
    w: countWords(main.textContent),
    im: pictures.length,
    al: pictures.filter((i) => !i.hasAttribute('alt')).length,
    ln: [...main.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')).filter((h) => h[0] === '/'),
  };
}

async function audit() {
  if (auditResult) return auditResult;
  const out = {},
    queue = [...PAGES];
  await Promise.all(
    [1, 2, 3, 4].map(async () => {
      while (queue.length) {
        const [path] = queue.shift();
        out[path] = await auditPage(path).catch(() => ({
          ...EMPTY_AUDIT,
        }));
      }
    }),
  );
  return (auditResult = out);
}

const searchTextOf = (p) => {
  const a = (auditResult || {})[p] || {},
    o = app.db.seo[p] || {};
  return {
    t: o.t || a.t || '',
    d: o.d || a.d || '',
    k: o.k || '',
    no: !!o.no,
  };
};

const searchScore = (p) => {
  const a = (auditResult || {})[p];
  if (!a)
    return {
      n: 0,
      c: [],
    };
  const s = searchTextOf(p),
    dup = PAGES.filter((x) => searchTextOf(x[0]).d === s.d).length > 1,
    kw = s.k.toLowerCase().trim(),
    c = [
      [s.t.length >= 20 && s.t.length <= 60, 'Make the title 20 to 60 letters', 20, 'Now ' + s.t.length],
      [
        s.d.length >= 70 && s.d.length <= 160,
        'Write a description of 70 to 160 letters',
        15,
        'Now ' + s.d.length,
      ],
      [!dup, 'Give this page its own description', 15, dup ? 'The same text is used on other pages' : ''],
      [a.h1 === 1, 'Use one main heading', 10, 'Now ' + a.h1],
      [a.w >= 150, 'Write at least 150 words', 10, a.w + ' words'],
      [!a.al, 'Describe every picture', 10, a.al ? a.al + ' without' : ''],
      [a.ms < 800, 'Open in under one second', 5, a.ms + ' ms'],
      [!!kw, 'Choose a search phrase', 5, ''],
      [
        kw && (s.t + ' ' + s.d).toLowerCase().includes(kw),
        'Use the phrase in the title or description',
        10,
        '',
      ],
    ];
  return {
    n: c.reduce((x, y) => x + (y[0] ? y[2] : 0), 0),
    c,
  };
};

const scoreColour = (n) => (n >= 80 ? 'good' : n >= 55 ? 'warn' : 'bad');
const searchablePages = () =>
  PAGES.filter(
    (p) =>
      !/not-found|offline|server-error|maintenance|no-access|too-many|session|thank|confirmed/.test(p[0]),
  );

views.seo = (id) => {
  if (!auditResult) {
    audit().then(() => app.route[0] === 'seo' && render());
    return head('Search (SEO)', 'Reading every page of the website…') + box('', '<div class="load"></div>');
  }
  if (id) return pageSearchView(decodePath(id));
  const L = searchablePages()
      .map((p) => ({
        p,
        s: searchScore(p[0]),
      }))
      .sort((a, b) => a.s.n - b.s.n),
    g = (k) => L.filter((x) => scoreColour(x.s.n) === k).length,
    av_ = Math.round(L.reduce((a, x) => a + x.s.n, 0) / L.length);
  return (
    head(
      'Search (SEO)',
      'How ready each page is for Google. The checks read your real pages.',
      button('Check again', 'seore') + button('Open sitemap', 'smap', '', '', 'file'),
    ) +
    `<div class="g12">${box('Overall', `<div class="ring">${scoreRing(av_)}</div><ul class="chk big"><li>${tag('Good', 'good')} ${g('good')} pages</li><li>${tag('Could be better', 'warn')} ${g('warn')} pages</li><li>${tag('Needs work', 'bad')} ${g('bad')} pages</li></ul>`)}${box('Search results from Google', '<p class="empty">Clicks, impressions and positions appear here after Google Search Console is connected.</p>')}</div>` +
    box(
      'Pages, weakest first',
      table(
        ['Page', 'Score', 'Title in Google', 'What to fix first'],
        L.map((x) => ({
          p: 'seo/' + encodePath(x.p[0]),
          c: [
            `<b>${escapeHtml(x.p[1])}</b><small>${x.p[0]}</small>`,
            tag(x.s.n + '', scoreColour(x.s.n)),
            escapeHtml(searchTextOf(x.p[0]).t),
            escapeHtml((x.s.c.filter((c) => !c[0]).sort((a, b) => b[2] - a[2])[0] || [0, 'Nothing'])[1]),
          ],
        })),
      ),
    )
  );
};

const scoreRing = (n) =>
  `<svg viewBox="0 0 120 120" role="img" aria-label="Score ${n} of 100"><circle cx="60" cy="60" r="50" fill="none" stroke="#E3EAF6" stroke-width="11"/><circle cx="60" cy="60" r="50" fill="none" stroke="${n >= 80 ? '#12805C' : n >= 55 ? '#2563EB' : '#E30613'}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${n * 3.14} 400" transform="rotate(-90 60 60)"/><text x="60" y="71" text-anchor="middle" class="big">${n}</text></svg>`;

function pageSearchView(p) {
  const s = searchTextOf(p),
    c = searchScore(p),
    ed = can('seo', 2);
  return (
    head(
      escapeHtml(pageName(p)),
      escapeHtml(p),
      can('pages', 2) ? button('Edit the page', 'push', 'pages/' + encodePath(p)) : '',
    ) +
    `<div class="g21"><div>${box(
      'In Google',
      `<div class="goog"><span>${escapeHtml(location.host)} › ${escapeHtml(p.slice(1).replace(/\//g, ' › '))}</span><b>${escapeHtml(s.t)}</b><p>${escapeHtml(s.d)}</p></div><form data-form="seo" data-id="${escapeHtml(p)}">${field(
        'Title',
        't',
        s.t,
        {
          help: s.t.length + ' letters. Aim for 20 to 60.',
        },
      )}${field('Description', 'd', s.d, {
        area: 3,
        help: s.d.length + ' letters. Aim for 70 to 160.',
      })}${field('Search phrase', 'k', s.k, {
        ph: 'For example: AI agents for small business',
      })}<label class="ck"><input type="checkbox" data-f="no" ${s.no ? 'checked' : ''}> Ask Google not to show this page</label>${ed ? `<div class="row"><button class="b pri" type="submit">Save and publish</button>${button('Suggest wording', 'seosug', p)}</div>` : ''}</form>`,
    )}</div>${box('Score', `<div class="ring">${scoreRing(c.n)}</div><ul class="chk">${c.c.map((x) => `<li class="${x[0] ? '' : 'no'}">${icon(x[0] ? 'ok' : 'x', 16)}<span>${x[1]}${x[3] ? `<small>${escapeHtml(x[3])}</small>` : ''}</span></li>`).join('')}</ul>`)}</div>`
  );
}

actions.seore = () => {
  auditResult = null;
  render();
};

actions.seosug = (p) => {
  const n = pageName(p),
    t = n === 'Home' ? 'NAIR.AI, practical AI for every business' : n + ' for business | NAIR.AI',
    d = (
      n === 'Home'
        ? 'Practical AI consulting, custom solutions, agents, governance and training for businesses of every size.'
        : `${n}: clear steps, plain language and a person who approves the result. See how NAIR.AI can help your business.`
    ).slice(0, 158);
  find('[data-form=seo] [data-f=t]').value = t.slice(0, 60);
  find('[data-form=seo] [data-f=d]').value = d;
  find('[data-form=seo] [data-f=k]').value = n.toLowerCase();
  toast('Suggestion added. Read it, then save.');
};

actions.smap = () => open('/sitemap.xml', '_blank', 'noopener');

views.health = () => {
  if (!auditResult) {
    audit().then(() => app.route[0] === 'health' && render());
    return head('Site health', 'Opening every page to check it…') + box('', '<div class="load"></div>');
  }
  const K = new Set([...PAGES.map((p) => p[0]), '/events', '/admin', '/pricing', '/stories']),
    bad = [];
  PAGES.forEach((p) =>
    auditResult[p[0]].ln.forEach((l) => {
      const u = l.split(/[?#]/)[0].replace(/(.)\/$/, '$1');
      if (!K.has(u) && !/^\/(assets|page|journal\/post)/.test(u)) bad.push([p[0], l]);
    }),
  );
  const A = PAGES.map((p) => [p, auditResult[p[0]]]),
    slow = [...A].sort((a, b) => b[1].ms - a[1].ms),
    okn = A.filter((a) => a[1].ok).length;
  return (
    head(
      'Site health',
      'A real check of every page, link and picture.',
      button('Check again', 'hre', '', 'pri'),
    ) +
    `<div class="kpis sm"><div class="kpi"><span>Pages that open</span><b>${okn} of ${A.length}</b></div><div class="kpi"><span>Broken links</span><b class="${bad.length ? 'late' : ''}">${bad.length}</b></div><div class="kpi"><span>Average response</span><b>${Math.round(A.reduce((a, x) => a + x[1].ms, 0) / A.length)} ms</b></div><div class="kpi"><span>Size of the database</span><b>${sizeOf(app.db.system.databaseKb)}</b></div></div><div class="g2">${box(
      'Links to repair',
      table(
        ['On page', 'Broken link'],
        bad.map((b) => ({
          c: [escapeHtml(pageName(b[0])), '<code>' + escapeHtml(b[1]) + '</code>'],
        })),
        'Every link works.',
      ),
    )}${box(
      'Slowest pages',
      barList(
        slow.slice(0, 8).map((x) => ({
          n: x[0][1],
          v: x[1].ms,
        })),
        {
          f: (v) => v + ' ms',
        },
      ),
    )}</div>`
  );
};

actions.hre = () => {
  auditResult = null;
  render();
};
