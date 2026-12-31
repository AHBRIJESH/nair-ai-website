/* Small building blocks used by every view. */
import { find, findAll } from './dom';
import { escapeHtml } from './format';
import { icon } from './icons';
import { app } from './state';
import { log, save } from './store';

export const button = (t, a, v = '', c = '', i = '') =>
  `<button type="button" class="b ${c}" data-a="${a}" data-v="${escapeHtml(v)}">${i ? icon(i, 18) : ''}${t}</button>`;
export const pageLink = (t, p, c = '') =>
  `<a class="${c}" data-a="go" data-v="${escapeHtml(p)}" href="#/${escapeHtml(p)}">${t}</a>`;
export const tag = (t, c = '') => `<span class="tag ${c}">${escapeHtml(t)}</span>`;

const STATUS_COLOURS = {
  New: 'blue',
  Contacted: '',
  Proposal: 'navy',
  Won: 'good',
  Lost: 'mute',
  Draft: 'mute',
  'Needs review': 'warn',
  Scheduled: 'blue',
  Published: 'good',
  Off: 'mute',
  Approved: 'good',
  Sent: 'blue',
  Paid: 'good',
  Due: 'blue',
  Overdue: 'bad',
  Active: 'good',
  Paused: 'warn',
  Ended: 'mute',
  Live: 'good',
  Suspended: 'bad',
  Confirmed: 'good',
  Cancelled: 'mute',
  Waiting: 'warn',
  'Not sent': 'bad',
};

export const statusTag = (t) => tag(t, STATUS_COLOURS[t] || '');
export const head = (t, sub = '', right = '') =>
  `<div class="hd"><div><h1>${t}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${right ? `<div class="row">${right}</div>` : ''}</div>`;

export const field = (l, n, v, o = {}) =>
  `<label class="f ${o.w || ''}"><span>${l}</span>${
    o.opts
      ? `<select data-f="${n}">${o.opts
          .map((x) => {
            const [k, t] = Array.isArray(x) ? x : [x, x];
            return `<option value="${escapeHtml(k)}"${String(k) === String(v) ? ' selected' : ''}>${escapeHtml(t)}</option>`;
          })
          .join('')}</select>`
      : o.area
        ? `<textarea data-f="${n}" rows="${o.area}" placeholder="${escapeHtml(o.ph || '')}">${escapeHtml(v)}</textarea>`
        : `<input data-f="${n}" type="${o.type || 'text'}" value="${escapeHtml(v)}" placeholder="${escapeHtml(o.ph || '')}" ${o.x || ''}>`
  }${o.help ? `<small>${o.help}</small>` : ''}</label>`;

export const toggle = (on, a, v, l) =>
  `<button type="button" role="switch" aria-checked="${!!on}" aria-label="${escapeHtml(l)}" class="sw${on ? ' on' : ''}" data-a="${a}" data-v="${escapeHtml(v)}"><i></i></button>`;
export const box = (t, b, r = '', c = '') =>
  `<section class="box ${c}">${t ? `<header><h2>${t}</h2>${r}</header>` : ''}${b}</section>`;

export const table = (cols, rows, empty = 'Nothing here yet.') =>
  rows.length
    ? `<div class="tw"><table><thead><tr>${cols
        .map((c) => {
          const n = c[0] === '>';
          return `<th${n ? ' class="n"' : ''}>${n ? c.slice(1) : c}</th>`;
        })
        .join(
          '',
        )}</tr></thead><tbody>${rows.map((r) => `<tr${r.p ? ` data-a="go" data-v="${escapeHtml(r.p)}" class="cl" tabindex="0"` : ''}>${r.c.map((x, i) => `<td${cols[i][0] === '>' ? ' class="n"' : ''}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
    : `<p class="empty">${empty}</p>`;

export const tabs = (L, on, base) =>
  `<nav class="tabs">${L.map(([k, t]) => `<a data-a="go" data-v="${base}/${k}" href="#/${base}/${k}" class="${k === on ? 'on' : ''}">${t}</a>`).join('')}</nav>`;
export const avatar = (u, s = 36) =>
  u && u.img
    ? `<img class="av" src="${u.img}" alt="" style="width:${s}px;height:${s}px">`
    : `<span class="av" style="width:${s}px;height:${s}px;font-size:${s * 0.38}px">${escapeHtml(
        (u ? u.n : '?')
          .split(' ')
          .map((x) => x[0])
          .slice(0, 2)
          .join(''),
      )}</span>`;
let toastTimer;

export function toast(t, c = '') {
  let e = find('.toast');
  if (!e) return;
  e.className = 'toast show ' + c;
  e.innerHTML = icon(c === 'bad' ? 'x' : 'ok', 18) + escapeHtml(t);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => e.classList.remove('show'), 3800);
}

export function modal(t, b, ok, label = 'Save', c = '') {
  app.onModalOk = ok;
  app.focusBeforeModal = document.activeElement;
  const m = find('.mod');
  m.innerHTML = `<div class="mbg" data-a="mx"></div><div class="mbx ${c}" role="dialog" aria-modal="true" aria-label="${escapeHtml(t)}"><header><h2>${escapeHtml(t)}</h2><button type="button" class="ib" data-a="mx" aria-label="Close">${icon('x')}</button></header><div class="mb">${b}</div>${label ? `<footer>${button('Cancel', 'mx')}${button(label, 'mok', '', 'pri')}</footer>` : ''}</div>`;
  m.hidden = false;
  const f = find('.mb input,.mb textarea,.mb select');
  (f || find('.mbx button')).focus();
}

export const closeModal = () => {
  const m = find('.mod');
  if (m) {
    m.hidden = true;
    m.innerHTML = '';
  }
  app.onModalOk = null;
  if (app.focusBeforeModal && app.focusBeforeModal.isConnected) app.focusBeforeModal.focus();
};

export const modalValues = () =>
  Object.fromEntries(
    findAll('.mod [data-f]').map((e) => [e.dataset.f, e.type === 'checkbox' ? e.checked : e.value]),
  );

export const ask = (t, b, ok, label = 'Yes, continue') =>
  modal(
    t,
    `<p>${b}</p>`,
    () => {
      ok();
      return true;
    },
    label,
  );

export function downloadText(name, text, type = 'text/plain') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(
    new Blob([text], {
      type,
    }),
  );
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4e3);
}

export const downloadCsv = (name, cols, rows) => {
  downloadText(
    name + '.csv',
    [cols, ...rows]
      .map((r) =>
        r
          .map((x) => {
            x = String(x == null ? '' : x);
            if (/^[=+\-@]/.test(x) && isNaN(x)) x = "'" + x;
            return '"' + x.replace(/"/g, '""') + '"';
          })
          .join(','),
      )
      .join('\n'),
    'text/csv',
  );
  log('Exported', name, app.route[0]);
  save();
  toast('File downloaded');
};
