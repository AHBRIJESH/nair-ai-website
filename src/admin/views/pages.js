import { moveToBin } from '../bin';
import { find, findAll } from '../dom';
import { copyOf, currentTime, escapeHtml, formatDateTime, newId, timeAgo } from '../format';
import { icon } from '../icons';
import { can, need } from '../permissions';
import { PAGES, pageName } from '../records';
import { actions, views } from '../registry';
import { decodePath, encodePath, go } from '../router';
import { render } from '../shell';
import { app } from '../state';
import { log, note, save, saveSoon } from '../store';
import {
  ask,
  avatar,
  box,
  button,
  closeModal,
  field,
  head,
  modal,
  modalValues,
  table,
  tag,
  toast,
  toggle,
} from '../ui';
import { media } from './media';
import { missingView } from './visits';

const changeCount = (k) => Object.keys(app.db.cms.draft[k] || {}).length;

views.pages = (id) => {
  if (id) return pageEditorView(decodePath(id));
  const q = (app.view.pq || '').toLowerCase(),
    ed = can('pages', 2),
    L = PAGES.filter((p) => !q || (p[1] + p[0]).toLowerCase().includes(q));
  return (
    head(
      'Website pages',
      'Open a page, click any words or picture, and change them. Visitors see it after you publish.',
      (ed ? button('Add a page', 'xadd', '', 'pri', 'plus') : '') +
        (changeCount('*') ? tag('Header changes waiting', 'warn') : ''),
    ) +
    box(
      'Your own pages',
      table(
        ['Page', 'Type', 'Address', 'Visitors can see it', ''],
        [
          ...app.db.hidden.map((h) => ({
            c: [
              `<b>${escapeHtml(h.n)}</b><small>${escapeHtml(h.d)}</small>`,
              'Ready, not published',
              '<code>' + h.p + '</code>',
              can('pages', 3) ? toggle(h.on, 'hon', h.p, 'Show ' + h.n) : h.on ? 'Yes' : 'No',
              button('Edit', 'push', 'pages/' + encodePath(h.p), 'sm'),
            ],
          })),
          ...app.db.xpages.map((p) => ({
            c: [
              `<b>${escapeHtml(p.t)}</b><small>${escapeHtml(p.sum)}</small>`,
              escapeHtml(p.kind),
              '<code>/page/' + escapeHtml(p.id) + '</code>',
              can('pages', 3) ? toggle(p.on, 'xon', p.id, 'Show ' + p.t) : p.on ? 'Yes' : 'No',
              button('Edit', 'push', 'pages/x:' + p.id, 'sm'),
            ],
          })),
        ],
      ),
    ) +
    box(
      'Every page on the website',
      `<div class="bar"><input type="search" id="pq" data-q="pq" value="${escapeHtml(app.view.pq || '')}" placeholder="Search a page" aria-label="Search pages"><span class="mut">${L.length} pages</span></div>` +
        table(
          ['Page', 'Address', 'Status', 'Last published'],
          L.map((p) => {
            const h = app.db.cms.hist.find((x) => x.p === p[0]);
            return {
              p: 'pages/' + encodePath(p[0]),
              c: [
                `<b>${escapeHtml(p[1])}</b>`,
                `<code>${p[0]}</code>`,
                changeCount(p[0])
                  ? tag(changeCount(p[0]) + ' unpublished changes', 'warn')
                  : tag('Live', 'good'),
                h ? timeAgo(h.at) + ' by ' + escapeHtml(h.n) : 'Original',
              ],
            };
          }),
        ),
    )
  );
};

actions.hon = (p) => {
  if (!need('pages', 3)) return;
  const h = app.db.hidden.find((x) => x.p === p);
  const f = () => {
    h.on = !h.on;
    log(h.on ? 'Published a page' : 'Hid a page', h.n, 'pages');
    save();
    render();
    toast(h.n + (h.on ? ' is now visible' : ' is hidden'));
  };
  h.on
    ? f()
    : ask(
        'Show ' + h.n + ' to visitors?',
        escapeHtml(h.d) + ' Please check the content before you publish it.',
        f,
        'Publish',
      );
};

actions.xon = (i) => {
  if (!need('pages', 3)) return;
  const p = app.db.xpages.find((x) => x.id === i);
  p.on = !p.on;
  log(p.on ? 'Published a page' : 'Hid a page', p.t, 'pages');
  save();
  render();
  toast(p.t + (p.on ? ' is now visible' : ' is hidden'));
};

const slugOf = (t) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'page';

actions.xadd = () =>
  need('pages') &&
  modal(
    'Add a page',
    field('Page name', 't', '') +
      field('One sentence about it', 'sum', '') +
      field('Start from', 'kind', 'Information page', {
        opts: ['Information page', 'Campaign landing page', 'Careers', 'Empty'],
      }),
    () => {
      const v = modalValues();
      if (!v.t.trim()) return (toast('Please enter a name', 'bad'), false);
      let id = slugOf(v.t);
      while (app.db.xpages.some((p) => p.id === id)) id += '-2';
      app.db.xpages.push({
        id,
        t: v.t,
        sum: v.sum,
        kind: v.kind,
        on: false,
        foot: v.kind !== 'Campaign landing page',
        blocks:
          v.kind === 'Campaign landing page'
            ? [
                {
                  h: 'The problem you know',
                  p: 'Describe one weekly task your visitor would like to hand over.',
                },
                {
                  h: 'What changes',
                  p: 'Say what gets easier, in one sentence.',
                  bt: 'Book a Free AI Assessment',
                  bl: '/book',
                },
              ]
            : [
                {
                  h: 'First section',
                  p: 'Write your text here.',
                },
              ],
      });
      log('Added a page', v.t, 'pages');
      save();
      go('pages/x:' + id, 'push');
      return true;
    },
    'Create',
  );

function pageEditorView(p) {
  if (p.startsWith('x:')) return customPageEditor(p.slice(2));
  const ed = can('pages', 2);
  return `<div class="edh"><div><h1>${escapeHtml(pageName(p))}</h1><p class="edst"></p></div><div class="row"><div class="seg">${[
    ['1440', 'desk', 'Desktop'],
    ['820', 'page', 'Tablet'],
    ['390', 'phone', 'Phone'],
  ]
    .map(
      (x) =>
        `<button type="button" data-a="edw" data-v="${x[0]}" aria-label="${x[2]}" aria-pressed="${(app.view.edw || '1440') === x[0]}">${icon(x[1], 18)}</button>`,
    )
    .join(
      '',
    )}</div>${button('History', 'edhist', p)}${ed ? button('Discard', 'eddisc', p) : ''}${can('pages', 3) ? button('Publish', 'edpub', p, 'pri') : ed ? button('Ask for approval', 'edask', p, 'pri') : ''}</div></div><div class="edt"><aside class="edl"><p class="mut">Loading the page…</p></aside><div class="edv">${`<iframe title="Page preview" src="${p}${p.includes('?') ? '&' : '?'}cms=edit"></iframe>`}</div></div>`;
}

let openEditor = null;

export function mountEditor(p) {
  const L = find('.edl'),
    W = find('.edv'),
    fr = find('iframe', W),
    ed = can('pages', 2);
  let S = [],
    open = 0,
    cms = null;
  const D = (s) => app.db.cms.draft[s] || (app.db.cms.draft[s] = {}),
    cur = (s, k) => {
      const d = app.db.cms.draft[s] || {},
        l = app.db.cms.live[s] || {};
      return k in d ? d[k] : k in l ? l[k] : null;
    };
  const st = () => {
    const n = changeCount(p) + changeCount('*');
    find('.edst').innerHTML = n
      ? `${n} change${n > 1 ? 's' : ''} saved, not published yet`
      : 'Everything is published';
  };
  const put = (s, k, v) => {
    const d = D(s),
      l = app.db.cms.live[s] || {};
    if (v === (k in l ? l[k] : k === 'add' ? undefined : k[0] === 'h' ? 0 : k.slice(2))) delete d[k];
    else d[k] = v;
    app.db.cms.dAt = currentTime();
    saveSoon();
    if (cms) cms.load(app.db.cms);
    st();
  };
  const item = (s, it) => {
    const v = cur(s, it.k);
    if (it.y === 'img')
      return `<div class="ei" data-k="${escapeHtml(it.k)}"><span>Picture</span><div class="eim"><img src="${escapeHtml(v || it.v)}" alt="">${ed ? button('Change', 'edimg', s + '|' + it.k, 'sm') : ''}</div></div>`;
    if (it.y === 'link')
      return `<label class="ei" data-k="${escapeHtml(it.k)}"><span>Link of “${escapeHtml(it.n)}”</span><input data-s="${escapeHtml(s)}" data-k="${escapeHtml(it.k)}" value="${escapeHtml(v == null ? it.v : v)}" ${ed ? '' : 'disabled'}></label>`;
    const t = v == null ? it.v : v;
    return `<label class="ei" data-k="${escapeHtml(it.k)}"><span>${it.n}</span>${it.v.length > 46 ? `<textarea rows="${Math.min(6, Math.ceil(it.v.length / 38))}" data-s="${escapeHtml(s)}" data-k="${escapeHtml(it.k)}" ${ed ? '' : 'disabled'}>${escapeHtml(t)}</textarea>` : `<input data-s="${escapeHtml(s)}" data-k="${escapeHtml(it.k)}" value="${escapeHtml(t)}" ${ed ? '' : 'disabled'}>`}</label>`;
  };
  const draw = () => {
    L.innerHTML =
      (ed
        ? '<p class="tipb">Click any words or picture in the page to edit them. To reach text inside a tab, open that tab in the page first.</p>'
        : '') +
      S.map((s, i) => {
        const h = cur(s.s, s.h);
        return `<section class="es${i === open ? ' on' : ''}${h ? ' off' : ''}"><header><button type="button" data-eo="${i}" aria-expanded="${i === open}">${icon('down', 16)}<b>${escapeHtml(s.t)}</b></button>${s.h && ed ? `<button type="button" class="ib" data-eh="${i}" aria-label="${h ? 'Show' : 'Hide'} this section" title="${h ? 'Show' : 'Hide'} this section">${icon(h ? 'x' : 'eye', 17)}</button>` : ''}</header>${i === open ? `<div>${s.i.map((x) => item(s.s, x)).join('') || '<p class="mut">Nothing to edit here.</p>'}${s.h && ed ? button('Add a section below', 'edadd', s.n, 'sm', 'plus') : ''}</div>` : ''}</section>`;
      }).join('') +
      ((cur(p, 'add') || []).length
        ? `<h3>Sections you added</h3>${cur(p, 'add')
            .map(
              (a, i) =>
                `<div class="ead"><b>${escapeHtml(a.h)}</b><span>${button('Edit', 'edaed', i, 'sm')}${button('Remove', 'edadx', i, 'sm')}</span></div>`,
            )
            .join('')}`
        : '');
  };
  L.onclick = (e) => {
    const o = e.target.closest('[data-eo]'),
      h = e.target.closest('[data-eh]');
    if (o) {
      open = +o.dataset.eo === open ? -1 : +o.dataset.eo;
      draw();
      if (cms && S[open]) cms.goto(open);
    }
    if (h) {
      const s = S[+h.dataset.eh];
      put(p, s.h, cur(p, s.h) ? 0 : s.path);
      draw();
    }
  };
  L.oninput = (e) => {
    const t = e.target;
    if (t.dataset.k) put(t.dataset.s, t.dataset.k, t.value);
  };
  L.addEventListener('focusin', (e) => {
    if (cms && e.target.dataset.k) cms.mark(e.target.dataset.k);
  });
  const pickK = (s, k) => {
    let i = S.findIndex((x) => x.s === s && x.i.some((y) => y.k === k));
    if (i < 0) return;
    open = i;
    draw();
    const el = [...L.querySelectorAll('.ei')].find((x) => x.dataset.k === k);
    if (el) {
      el.scrollIntoView({
        block: 'center',
      });
      el.classList.add('hit');
      const f = el.querySelector('input,textarea,button');
      if (f) f.focus();
    }
  };
  const fit = () => {
    if (!fr) return;
    const w = +(app.view.edw || 1440),
      k = Math.min(1, W.clientWidth / w);
    fr.style.width = w + 'px';
    fr.style.height = W.clientHeight / k + 'px';
    fr.style.transform = `scale(${k})`;
    fr.style.left = Math.max(0, (W.clientWidth - w * k) / 2) + 'px';
  };
  fit();
  const ro = new ResizeObserver(fit);
  ro.observe(W);
  app.timers.push(() => ro.disconnect());
  const hook = () => {
    let n = 0;
    const w = () => {
      if (!fr.isConnected) return;
      try {
        cms = fr.contentWindow.pageEditor;
      } catch (e) {}
      if (!cms || !cms.ready) {
        if (n++ < 80) setTimeout(w, 150);
        else L.innerHTML = '<p class="mut">The preview did not load. Please refresh this page.</p>';
        return;
      }
      cms.load(app.db.cms);
      S = cms.scan();
      cms.onpick = pickK;
      cms.onchange = () => {
        if (L.contains(document.activeElement)) return;
        const t = S[open] && S[open].t;
        S = cms.scan();
        if (t)
          open = Math.max(
            0,
            S.findIndex((x) => x.t === t),
          );
        draw();
      };
      draw();
      st();
    };
    w();
  };
  fr.onload = hook;
  hook();
  actions.edw = (v) => {
    app.view.edw = v;
    findAll('[data-a=edw]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v));
    fit();
  };
  actions.edimg = (v) => {
    const i = v.indexOf('|');
    media((x) => {
      put(v.slice(0, i), v.slice(i + 1), x);
      draw();
    });
  };
  const addF = (a) =>
    field('Heading', 'h', a.h || '') +
    field('Text', 'p', a.p || '', {
      area: 4,
    }) +
    field('Button words', 'bt', a.bt || '') +
    field('Button link', 'bl', a.bl || '') +
    field('Picture address, optional', 'img', a.img || '', {
      help: 'Copy an address from the Media library.',
    });
  actions.edadd = (n) =>
    modal(
      'Add a section',
      addF({}),
      () => {
        const v = modalValues();
        if (!v.h.trim()) return (toast('Please enter a heading', 'bad'), false);
        put(p, 'add', [
          ...(cur(p, 'add') || []),
          {
            id: newId('S'),
            after: +n,
            ...v,
          },
        ]);
        draw();
        return true;
      },
      'Add',
    );
  actions.edaed = (i) => {
    const a = copyOf(cur(p, 'add'));
    modal('Edit section', addF(a[i]), () => {
      Object.assign(a[i], modalValues());
      put(p, 'add', a);
      draw();
      return true;
    });
  };
  actions.edadx = (i) => {
    put(
      p,
      'add',
      cur(p, 'add').filter((_, j) => j !== +i),
    );
    draw();
  };
  openEditor = {
    draw,
    st,
  };
}

actions.edpub = (p) => {
  if (!need('pages', 3)) return;
  const n = changeCount(p) + changeCount('*');
  if (!n) return toast('There is nothing new to publish');
  for (const k of [p, '*']) {
    if (!changeCount(k)) continue;
    app.db.cms.hist.unshift({
      id: newId('H'),
      p: k,
      at: currentTime(),
      n: app.user.n,
      c: changeCount(k),
      old: copyOf(app.db.cms.live[k] || {}),
    });
    app.db.cms.live[k] = {
      ...(app.db.cms.live[k] || {}),
      ...app.db.cms.draft[k],
    };
    for (const x in app.db.cms.live[k])
      if (x[0] === 'h' && !app.db.cms.live[k][x]) delete app.db.cms.live[k][x];
    delete app.db.cms.draft[k];
  }
  app.db.cms.hist.length > 80 && app.db.cms.hist.pop();
  log('Published a page', pageName(p), 'pages', n + ' changes');
  save();
  openEditor && openEditor.st();
  toast('Published. Visitors see it now.');
};

actions.edask = (p) => {
  note(app.user.n + ' asks you to approve changes on ' + pageName(p), 'pages/' + encodePath(p));
  log('Asked for approval', pageName(p), 'pages');
  save();
  toast('Sent for approval');
};

actions.eddisc = (p) =>
  changeCount(p) + changeCount('*')
    ? ask(
        'Discard unpublished changes?',
        'The page goes back to what visitors see now.',
        () => {
          delete app.db.cms.draft[p];
          delete app.db.cms.draft['*'];
          log('Discarded changes', pageName(p), 'pages');
          save();
          render();
        },
        'Discard',
      )
    : toast('There is nothing to discard');

actions.edhist = (p) => {
  const H = app.db.cms.hist.filter((h) => h.p === p || h.p === '*');
  modal(
    'Earlier versions',
    H.length
      ? `<ul class="act">${H.map(
          (h) =>
            `<li>${avatar(
              {
                n: h.n,
              },
              30,
            )}<span><b>${formatDateTime(h.at)}</b> ${escapeHtml(h.n)} published ${h.c} change${h.c > 1 ? 's' : ''}${h.p === '*' ? ' to the header and footer' : ''}<small>${can('pages', 3) ? button('Go back to before this', 'edback', h.id, 'sm') : ''}</small></span></li>`,
        ).join('')}</ul>`
      : '<p>No version yet. Each time you publish, the version before it is kept here.</p>',
    null,
    '',
  );
};

actions.edback = (i) => {
  if (!need('pages', 3)) return;
  const h = app.db.cms.hist.find((x) => x.id === i);
  app.db.cms.hist.unshift({
    id: newId('H'),
    p: h.p,
    at: currentTime(),
    n: app.user.n,
    c: 1,
    old: copyOf(app.db.cms.live[h.p] || {}),
  });
  app.db.cms.live[h.p] = copyOf(h.old);
  log('Restored an earlier version', pageName(h.p), 'pages');
  save();
  closeModal();
  render();
  toast('The earlier version is live again');
};

function customPageEditor(id) {
  const p = app.db.xpages.find((x) => x.id === id);
  if (!p) return missingView('This page was removed.', 'pages');
  const ed = can('pages', 2);
  return (
    head(
      escapeHtml(p.t),
      (p.on ? tag('Live', 'good') : tag('Hidden', 'mute')) + ' /page/' + escapeHtml(id),
      (p.on
        ? `<a class="b" href="/page/${escapeHtml(id)}" target="_blank" rel="noopener">${icon('ext', 18)}View page</a>`
        : '') +
        (ed
          ? button(p.on ? 'Hide page' : 'Publish page', 'xon', id, p.on ? '' : 'pri') +
            button('Delete', 'xdel', id)
          : ''),
    ) +
    `<div class="g2"><div>${box(
      'Content',
      `<form data-form="xpage" data-id="${id}">${field('Page name', 't', p.t)}${field('One sentence about it', 'sum', p.sum)}<label class="ck"><input type="checkbox" data-f="foot" ${p.foot ? 'checked' : ''}> Show a link in the footer</label>${p.blocks
        .map(
          (b, i) =>
            `<fieldset><legend>Section ${i + 1}</legend>${field('Heading', 'b' + i + 'h', b.h)}${field(
              'Text',
              'b' + i + 'p',
              b.p,
              {
                area: 4,
              },
            )}<div class="fg two">${field('Button words', 'b' + i + 't', b.bt || '')}${field('Button link', 'b' + i + 'l', b.bl || '')}</div>${field('Picture address, optional', 'b' + i + 'i', b.img || '')}${button('Remove section', 'xbx', id + '|' + i, 'sm')}</fieldset>`,
        )
        .join(
          '',
        )}<div class="row">${button('Add a section', 'xba', id, '', 'plus')}<button class="b pri" type="submit">Save page</button></div></form>`,
    )}</div>${box('Preview', `<div class="xpv"><h1>${escapeHtml(p.t)}</h1><p class="lead">${escapeHtml(p.sum)}</p>${p.blocks.map((b) => `<h2>${escapeHtml(b.h)}</h2><p>${escapeHtml(b.p)}</p>${b.img ? `<img src="${escapeHtml(b.img)}" alt="">` : ''}${b.bt ? `<span class="b pri">${escapeHtml(b.bt)}</span>` : ''}`).join('')}</div>`)}</div>`
  );
}

export const readCustomPage = (id) => {
  const p = app.db.xpages.find((x) => x.id === id),
    f = find('[data-form=xpage]'),
    g = (n) => find(`[data-f="${n}"]`, f);
  if (!f) return p;
  p.t = g('t').value || p.t;
  p.sum = g('sum').value;
  p.foot = g('foot').checked;
  p.blocks.forEach((b, i) => {
    b.h = g('b' + i + 'h').value;
    b.p = g('b' + i + 'p').value;
    b.bt = g('b' + i + 't').value;
    b.bl = g('b' + i + 'l').value;
    b.img = g('b' + i + 'i').value;
  });
  return p;
};

actions.xba = (id) => {
  readCustomPage(id).blocks.push({
    h: 'New section',
    p: '',
  });
  save();
  render();
};

actions.xbx = (v) => {
  const [i, n] = v.split('|');
  readCustomPage(i).blocks.splice(+n, 1);
  save();
  render();
};

actions.xdel = (id) =>
  ask(
    'Delete this page?',
    'It moves to the bin in Settings, where you can restore it.',
    () => {
      const i = app.db.xpages.findIndex((x) => x.id === id);
      moveToBin('xpages', i, app.db.xpages[i].t);
      go('pages');
    },
    'Delete',
  );
