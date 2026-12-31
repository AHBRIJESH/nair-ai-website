/* Charts drawn as SVG. */
import { find, findAll } from './dom';
import { escapeHtml, formatNumber, formatPercent } from './format';
import { app } from './state';

export const CHART_COLOURS = ['#2563EB', '#0D2A6B', '#E30613', '#8DB4F7', '#7E8CA6'];
let chartNumber = 0;

const roundUp = (m) => {
  m = Math.max(2, m);
  const p = 10 ** Math.floor(Math.log10(m || 1)),
    k = [1, 2, 4, 6, 8, 10].find((x) => x * p >= m);
  return k * p;
};

export function lineChart(S, L, o = {}) {
  const id = 'c' + chartNumber++,
    W = o.w || 760,
    H = o.h || 250,
    l = o.f ? 58 : 40,
    b = 26,
    t = 12,
    mx = roundUp(Math.max(1, ...S.flatMap((s) => s.v))),
    X = (i) => l + (W - l - 12) * (L.length < 2 ? 0.5 : i / (L.length - 1)),
    Y = (v) => t + (H - t - b) * (1 - v / mx),
    f = o.f || formatNumber;
  app.chartData[id] = {
    S,
    L,
    X,
    W,
    f,
    H,
    t,
    b,
  };
  const st = Math.max(1, Math.ceil(L.length / 7));
  return `<div class="ch" data-ch="${id}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(o.label || 'Line chart')}">${[0, 0.5, 1].map((k) => `<path d="M${l} ${Y(mx * k)}H${W - 12}" stroke="#E3EAF6"/><text x="${l - 8}" y="${Y(mx * k) + 4}" text-anchor="end">${f(mx * k)}</text>`).join('')}${L.map((x, i) => (i % st === 0 ? `<text x="${X(i)}" y="${H - 6}" text-anchor="middle">${escapeHtml(x)}</text>` : '')).join('')}${S.map(
    (s, j) => {
      const P = s.v.map((v, i) => X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join('L');
      return (
        (j === 0 && !o.flat
          ? `<path d="M${P}L${X(s.v.length - 1)} ${Y(0)}L${X(0)} ${Y(0)}Z" fill="${s.c || CHART_COLOURS[j]}" opacity=".08"/>`
          : '') +
        `<path class="ln" pathLength="1" d="M${P}" fill="none" stroke="${s.c || CHART_COLOURS[j]}" stroke-width="2" ${s.d ? 'stroke-dasharray="4 5" style="animation:none"' : ''} stroke-linejoin="round"/>`
      );
    },
  ).join(
    '',
  )}<g class="cx"></g></svg><div class="tip"></div>${S.length > 1 ? `<div class="lg">${S.map((s, j) => `<span><i style="background:${s.c || CHART_COLOURS[j]}"></i>${escapeHtml(s.n)}</span>`).join('')}</div>` : ''}</div>`;
}

export function columnChart(S, L, o = {}) {
  const id = 'c' + chartNumber++,
    W = o.w || 760,
    H = o.h || 240,
    l = o.f ? 58 : 40,
    b = 26,
    t = 12,
    sum = L.map((_, i) => S.reduce((a, s) => a + s.v[i], 0)),
    mx = roundUp(Math.max(1, ...sum)),
    bw = (W - l - 12) / L.length,
    X = (i) => l + bw * (i + 0.5),
    Y = (v) => t + (H - t - b) * (1 - v / mx),
    f = o.f || formatNumber,
    w = Math.min(30, bw * 0.62),
    st = Math.max(1, Math.ceil(L.length / 12));
  app.chartData[id] = {
    S,
    L,
    X,
    W,
    f,
    H,
    t,
    b,
    bar: 1,
  };
  return `<div class="ch" data-ch="${id}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(o.label || 'Column chart')}">${[0, 0.5, 1].map((k) => `<path d="M${l} ${Y(mx * k)}H${W - 12}" stroke="#E3EAF6"/><text x="${l - 8}" y="${Y(mx * k) + 4}" text-anchor="end">${f(mx * k)}</text>`).join('')}${L.map(
    (x, i) => {
      let a = 0;
      return (
        S.map((s, j) => {
          const v = s.v[i];
          if (!v) return '';
          const y = Y(a + v),
            h = Math.max(1, Y(a) - y - (a ? 2 : 0));
          a += v;
          const r = a === sum[i] ? Math.min(4, h) : 0;
          return `<path d="M${X(i) - w / 2} ${y + h}V${y + r}q0 ${-r} ${r} ${-r}h${w - 2 * r}q${r} 0 ${r} ${r}V${y + h}Z" fill="${s.c || CHART_COLOURS[j]}"/>`;
        }).join('') +
        (i % st === 0 ? `<text x="${X(i)}" y="${H - 6}" text-anchor="middle">${escapeHtml(x)}</text>` : '')
      );
    },
  ).join(
    '',
  )}<g class="cx"></g></svg><div class="tip"></div>${S.length > 1 ? `<div class="lg">${S.map((s, j) => `<span><i style="background:${s.c || CHART_COLOURS[j]}"></i>${escapeHtml(s.n)}</span>`).join('')}</div>` : ''}</div>`;
}

export function donut(P, o = {}) {
  const T = P.reduce((a, p) => a + p.v, 0) || 1;
  let a = -Math.PI / 2;
  const r = 62,
    seg = P.map((p, i) => {
      const d = (p.v / T) * Math.PI * 2,
        g = P.filter((x) => x.v).length > 1 ? 0.025 : 0,
        s = a + g,
        e = Math.max(s + 0.01, a + d - g);
      a += d;
      if (!p.v) return '';
      const c = (q) => [90 + Math.cos(q) * r, 90 + Math.sin(q) * r].map((x) => x.toFixed(2)).join(' ');
      return `<path d="M${c(s)}A${r} ${r} 0 ${e - s > Math.PI ? 1 : 0} 1 ${c(Math.min(e, s + 6.28))}" fill="none" stroke="${CHART_COLOURS[i % 5]}" stroke-width="24"><title>${escapeHtml(p.n)}: ${formatNumber(p.v)} (${formatPercent(p.v / T)})</title></path>`;
    }).join('');
  return `<div class="don"><svg viewBox="0 0 180 180" role="img" aria-label="${escapeHtml(o.label || 'Share')}">${seg}<text x="90" y="90" class="big${(o.f ? o.f(T) : formatNumber(T)).length > 6 ? ' sml' : ''}" text-anchor="middle">${o.f ? o.f(T) : formatNumber(T)}</text><text x="90" y="109" text-anchor="middle">${escapeHtml(o.u || '')}</text></svg><ul>${P.map((p, i) => `<li ${p.a ? `data-a="${p.a}" data-v="${escapeHtml(p.n)}" class="cl"` : ''}><i style="background:${CHART_COLOURS[i % 5]}"></i><span>${escapeHtml(p.n)}</span><b>${formatPercent(p.v / T)}</b></li>`).join('')}</ul></div>`;
}

export const barList = (P, o = {}) => {
  const m = Math.max(1, ...P.map((p) => p.v));
  return `<ul class="hb">${P.map((p) => `<li ${p.p ? `data-a="go" data-v="${escapeHtml(p.p)}" class="cl" tabindex="0"` : ''}><span>${escapeHtml(p.n)}</span><em><i style="width:${(p.v / m) * 100}%;background:${p.c || CHART_COLOURS[0]}"></i></em><b>${(o.f || formatNumber)(p.v)}</b></li>`).join('')}</ul>`;
};

export function heatMap(G) {
  const m = Math.max(1, ...G.flat()),
    D = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return `<div class="heat" role="img" aria-label="Visits by day and hour">${G.map((r, d) => `<span>${D[d]}</span>${r.map((v, h) => `<i style="background:${v ? `rgba(37,99,235,${(0.1 + (0.9 * v) / m).toFixed(2)})` : '#EFF4FC'}" title="${D[d]} ${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}: ${v} visits"></i>`).join('')}`).join('')}<span></span>${[0, 6, 12, 18].map((h) => `<small>${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}</small>`).join('')}</div>`;
}

export const spark = (v, c = '#2563EB') => {
  const m = Math.max(1, ...v),
    n = Math.min(...v);
  return `<svg class="spk" viewBox="0 0 110 34" preserveAspectRatio="none" aria-hidden="true"><path d="M${v.map((x, i) => ((i / (v.length - 1)) * 108 + 1).toFixed(1) + ' ' + (31 - ((x - n) / (m - n || 1)) * 28).toFixed(1)).join('L')}" fill="none" stroke="${c}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
};

export function flowChart(paths) {
  const C = [{}, {}, {}],
    K = {};
  for (const p of paths)
    for (let i = 0; i < 3; i++) {
      const a = p[i] || (i ? 'Left the site' : null);
      if (!a) break;
      C[i][a] = (C[i][a] || 0) + 1;
      if (i) {
        const b = p[i - 1];
        if (!b) break;
        K[i + '|' + b + '|' + a] = (K[i + '|' + b + '|' + a] || 0) + 1;
      }
      if (!p[i]) break;
    }
  const T = C.map((c) => {
      const s = Object.entries(c).sort(
          (a, b) => (a[0] === 'Left the site') - (b[0] === 'Left the site') || b[1] - a[1],
        ),
        keep = s.slice(0, 5).map((x) => x[0]);
      if (c['Left the site'] && !keep.includes('Left the site')) keep[4] = 'Left the site';
      return keep;
    }),
    nm = (i, a) => (T[i].includes(a) ? a : 'Other pages'),
    N = C.map((c, i) => {
      const o = {};
      for (const k in c) o[nm(i, k)] = (o[nm(i, k)] || 0) + c[k];
      return o;
    }),
    tot = Math.max(1, paths.length),
    H = 300,
    k = (H - 60) / tot,
    X = [0, 330, 660],
    P = N.map((o) => {
      let y = 6;
      const r = {};
      for (const n of Object.keys(o).sort(
        (a, b) =>
          (a === 'Left the site') - (b === 'Left the site') ||
          (a === 'Other pages') - (b === 'Other pages') ||
          o[b] - o[a],
      )) {
        r[n] = {
          y,
          h: Math.max(3, o[n] * k),
          i: 0,
          o: 0,
        };
        y += Math.max(3, o[n] * k) + 11;
      }
      return r;
    });
  const J = {};
  for (const q in K) {
    const [i, a, b] = q.split('|'),
      z = [i, nm(i - 1, a), nm(+i, b)].join('|');
    J[z] = (J[z] || 0) + K[q];
  }
  return `<div class="flow"><svg viewBox="0 0 860 ${H + 30}" role="img" aria-label="Where visitors go next">${Object.entries(
    J,
  )
    .sort((a, b) => b[1] - a[1])
    .map(([q, v]) => {
      const [i, a, b] = q.split('|'),
        s = P[i - 1][a],
        e = P[i][b],
        w = Math.max(1, v * k),
        y1 = s.y + s.o + w / 2,
        y2 = e.y + e.i + w / 2,
        x1 = X[i - 1] + 10,
        x2 = X[i];
      s.o += w;
      e.i += w;
      return `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="${b === 'Left the site' ? '#C9D3E4' : '#8DB4F7'}" stroke-width="${w}" opacity=".45"><title>${escapeHtml(a)} to ${escapeHtml(b)}: ${v} visits</title></path>`;
    })
    .join('')}${P.map((c, i) =>
    Object.entries(c)
      .map(
        ([n, b]) =>
          `<rect x="${X[i]}" y="${b.y}" width="10" height="${b.h}" rx="2" fill="${n === 'Left the site' ? '#7E8CA6' : '#0D2A6B'}"/><text x="${X[i] + 18}" y="${b.y + Math.min(b.h / 2, 14) + 5}">${escapeHtml(n)} <tspan font-weight="700">${N[i][n]}</tspan></text>`,
      )
      .join(''),
  ).join('')}</svg></div>`;
}

const MAP_PICTURE = '/assets/map.svg';

export const worldMap = (P) =>
  `<div class="map"><img src="${MAP_PICTURE}" alt=""><svg viewBox="0 20 960 400" aria-label="Where visitors are">${P.map(
    (p) => {
      const x = ((p.lo + 180) / 360) * 960,
        y = ((90 - p.la) / 180) * 480;
      return `<g class="cl" data-a="go" data-v="${escapeHtml(p.p || '')}"><circle cx="${x}" cy="${y}" r="${p.r || 6}" fill="${p.live ? '#E30613' : '#2563EB'}" opacity="${p.live ? 1 : 0.6}"/>${p.live ? `<circle class="ping" cx="${x}" cy="${y}" r="7" fill="none" stroke="#E30613" stroke-width="2"/>` : ''}<title>${escapeHtml(p.n)}</title></g>`;
    },
  ).join('')}</svg></div>`;

export function hover(ev) {
  const c = ev.target.closest && ev.target.closest('[data-ch]');
  findAll('.ch.h').forEach((x) => {
    if (x !== c) {
      x.classList.remove('h');
      find('.cx', x).innerHTML = '';
    }
  });
  if (!c || !c.dataset.ch) return;
  const d = app.chartData[c.dataset.ch];
  if (!d) return;
  const s = find('svg', c),
    r = s.getBoundingClientRect(),
    x = ((ev.clientX - r.left) / r.width) * d.W;
  let i = 0,
    b = 1e9;
  d.L.forEach((_, j) => {
    const q = Math.abs(d.X(j) - x);
    if (q < b) {
      b = q;
      i = j;
    }
  });
  c.classList.add('h');
  find('.cx', c).innerHTML =
    `<path d="M${d.X(i)} ${d.t}V${d.H - d.b}" stroke="#0D2A6B" stroke-dasharray="3 4" opacity="${d.bar ? 0 : 0.6}"/>`;
  const t = find('.tip', c);
  t.innerHTML = `<b>${escapeHtml(d.L[i])}</b>${d.S.map((q, j) => `<span><i style="background:${q.c || CHART_COLOURS[j]}"></i>${escapeHtml(q.n)} <em>${d.f(q.v[i] || 0)}</em></span>`).join('')}`;
  const tx = (d.X(i) / d.W) * r.width;
  t.style.left =
    Math.min(Math.max(tx + (tx > r.width * 0.6 ? -t.offsetWidth - 12 : 12), 0), r.width - t.offsetWidth) +
    'px';
}
