/* The sign-in page. */
import { api } from './api';
import { find, findAll } from './dom';
import { currentTime, escapeHtml } from './format';
import { LOGO } from './icons';
import { actions } from './registry';
import { path } from './router';
import { shell } from './shell';
import { app } from './state';
import { clearState, reload, save } from './store';
import { modal, toast } from './ui';
import { stopTour } from './views/help';

let LG = {
  s: 'in',
  em: '',
  er: '',
};

/* the door: two leaves under a crown of glass. Typing lights the rays, signing in opens the leaves */
let doorOpensAt = 0;

function drawDoor(w, h, big) {
  const ph = w < 760,
    W = ph ? Math.min(w - 28, 430) : Math.min(780, w * 0.6),
    fan = Math.round(ph ? Math.min(120, h * 0.16) : Math.max(104, Math.min(226, h * 0.225))),
    li = ph ? 52 : Math.max(48, Math.min(66, h * 0.075)),
    st = Math.round(Math.max(26, Math.min(84, h * 0.092))),
    dh = Math.max(
      ph ? 392 : 336,
      Math.min(ph ? 470 : 460, h - fan - li - st - (ph ? 44 : Math.max(52, h * 0.1))),
    ),
    x = (w - W) / 2,
    x2 = x + W,
    gy = Math.max(h - st, fan + li + dh + 30),
    dy = gy - dh,
    ly = dy - li,
    cx = w / 2,
    rx = W / 2,
    f = (n) => n.toFixed(1);
  const arc = (a, b, k) => [cx - Math.cos(k) * a, ly - Math.sin(k) * b],
    N = 9,
    P = Math.PI,
    hub = [rx * 0.2, fan * 0.3];
  let g = '';
  /* wall courses */
  const ch = ph ? 46 : 58;
  for (let r = 0, y = gy - ch; y > -ch; r++, y -= ch) {
    g += `<path d="M0 ${f(y)}H${w}" stroke="#C9D6EA" stroke-width="1.2"/><path d="M0 ${f(y + 1.4)}H${w}" stroke="#fff" stroke-width="1.2" opacity=".9"/>`;
    for (let q = (r % 2 ? 0 : 0.5) * ch * 2.4 - (w % (ch * 2.4)); q < w; q += ch * 2.4)
      g += `<path d="M${f(q)} ${f(y)}v${ch}" stroke="#C9D6EA" stroke-width="1.2"/><path d="M${f(q + 1.4)} ${f(y)}v${ch}" stroke="#fff" stroke-width="1.2" opacity=".8"/>`;
  }
  /* stones of the arch, one per ray */
  const t = ph ? 26 : Math.max(34, Math.min(58, h * 0.064));
  let v = '';
  for (let k = 0; k < N; k++) {
    const a = (P * k) / N,
      b = (P * (k + 1)) / N,
      m = (a + b) / 2,
      key = k === 4,
      o = key ? t * 1.34 : t,
      A = arc(rx, fan, a),
      B = arc(rx, fan, b),
      C = arc(rx + o, fan + o, b),
      D = arc(rx + o, fan + o, a);
    v += `<path d="M${f(A[0])} ${f(A[1])}A${f(rx)} ${fan} 0 0 1 ${f(B[0])} ${f(B[1])}L${f(C[0])} ${f(C[1])}A${f(rx + o)} ${f(fan + o)} 0 0 0 ${f(D[0])} ${f(D[1])}Z" fill="url(#${key ? 'dk' : k % 2 ? 'ds1' : 'ds2'})" stroke="#A9BCDC" stroke-width="1.2"/>`;
  }
  const kt = ly - fan - t * 0.2;
  v += `<path d="M${cx - 7} ${f(kt)}h14L${cx} ${f(kt - t * 0.92)}Z" fill="#E30613"/>`;
  /* glass and rays */
  let q = `<path d="M${f(x)} ${ly}A${f(rx)} ${fan} 0 0 1 ${f(x2)} ${ly}Z" fill="url(#dgl)"/>`;
  for (let k = 0; k < N; k++) {
    const a = (P * k) / N + 0.02,
      b = (P * (k + 1)) / N - 0.02,
      A = arc(rx * 0.955, fan * 0.93, a),
      B = arc(rx * 0.955, fan * 0.93, b),
      C = arc(hub[0] * 1.25, hub[1] * 1.25, b),
      D = arc(hub[0] * 1.25, hub[1] * 1.25, a);
    q += `<path class="pn" data-k="${k}" d="M${f(D[0])} ${f(D[1])}L${f(A[0])} ${f(A[1])}A${f(rx * 0.955)} ${f(fan * 0.93)} 0 0 1 ${f(B[0])} ${f(B[1])}L${f(C[0])} ${f(C[1])}A${f(hub[0] * 1.25)} ${f(hub[1] * 1.25)} 0 0 0 ${f(D[0])} ${f(D[1])}Z" fill="url(#dg2)"/>`;
    const m = ((P * k) / N + (P * (k + 1)) / N) / 2,
      T = arc(rx * 0.87, fan * 0.83, m),
      L = arc(hub[0] * 1.4, hub[1] * 1.4, m - 0.085),
      R = arc(hub[0] * 1.4, hub[1] * 1.4, m + 0.085);
    q += `<path class="ry${k === 4 ? ' rd' : ''}" data-k="${k}" d="M${f(L[0])} ${f(L[1])}L${f(T[0])} ${f(T[1])}L${f(R[0])} ${f(R[1])}Z"/>`;
  }
  for (let k = 1; k < N; k++) {
    const a = (P * k) / N,
      A = arc(rx, fan, a),
      D = arc(hub[0], hub[1], a);
    q += `<path d="M${f(D[0])} ${f(D[1])}L${f(A[0])} ${f(A[1])}" stroke="#EAF1FC" stroke-width="${ph ? 2.5 : 4}"/>`;
  }
  q += `<path d="M${f(cx - hub[0])} ${ly}A${f(hub[0])} ${f(hub[1])} 0 0 1 ${f(cx + hub[0])} ${ly}Z" fill="#F7FAFF" stroke="#B9C9E6" stroke-width="1.5"/><path d="M${f(x)} ${ly}A${f(rx)} ${fan} 0 0 1 ${f(x2)} ${ly}" fill="none" stroke="#EAF1FC" stroke-width="${ph ? 5 : 9}"/><path d="M${f(x)} ${ly}A${f(rx)} ${fan} 0 0 1 ${f(x2)} ${ly}" fill="none" stroke="#7F97C2" stroke-width="1.2" opacity=".8"/>`;
  /* columns */
  const cw = ph ? 0 : Math.max(52, Math.min(86, W * 0.105)),
    col = (X) =>
      `<g transform="translate(${f(X)} 0)"><rect x="${f(-cw * 0.62)}" y="${f(ly)}" width="${f(cw * 1.24)}" height="${li * 0.42}" rx="2" fill="url(#dc2)"/><path d="M${f(-cw * 0.56)} ${f(ly + li * 0.42)}h${f(cw * 1.12)}q-4 ${f(li * 0.5)} -${f(cw * 0.1)} ${f(li * 0.58)}h-${f(cw * 0.92)}q-${f(cw * 0.06)} 0 -${f(cw * 0.1)} -${f(li * 0.58)}z" fill="url(#dc2)"/><path d="M${f(-cw * 0.46)} ${dy}L${f(cw * 0.46)} ${dy}L${f(cw * 0.5)} ${f(gy - 26)}H${f(-cw * 0.5)}Z" fill="url(#dc1)"/>${[-0.3, -0.15, 0, 0.15, 0.3].map((z) => `<path d="M${f(cw * z)} ${dy + 8}L${f(cw * z * 1.08)} ${gy - 34}" stroke="#A9BCDC" stroke-width="1.6" opacity=".75"/>`).join('')}<rect x="${f(-cw * 0.6)}" y="${gy - 26}" width="${f(cw * 1.2)}" height="12" rx="6" fill="url(#dc2)"/><rect x="${f(-cw * 0.68)}" y="${gy - 14}" width="${f(cw * 1.36)}" height="14" fill="url(#dc2)"/></g>`;
  const cX = cw ? [x - cw * 0.78, x2 + cw * 0.78] : [],
    lx = ph ? x - 14 : x - cw * 1.55,
    lw = ph ? W + 28 : W + cw * 3.1;
  /* steps */
  let sp = '';
  const n = 3,
    sh = (h - gy) / n;
  for (let k = 0; k < n; k++)
    sp += `<path d="M${f(lx - 18 - k * 34)} ${f(gy + k * sh)}H${f(lx + lw + 18 + k * 34)}v${f(sh + 1)}H${f(lx - 18 - k * 34)}Z" fill="url(#dst${k})"/><path d="M${f(lx - 18 - k * 34)} ${f(gy + k * sh + 0.8)}H${f(lx + lw + 18 + k * 34)}" stroke="#fff" stroke-width="1.6"/>`;
  const hole = `M${f(x)} ${gy}V${f(ly)}A${f(rx)} ${fan} 0 0 1 ${f(x2)} ${f(ly)}V${gy}Z`;
  const def = (id, a, b, v) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}">${a.map((c, z) => `<stop offset="${b[z]}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  return {
    w,
    h,
    W,
    x,
    dy,
    dh,
    ly,
    li,
    fan,
    gy,
    ph,
    cx,
    st,
    svg: `<svg class="fc" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><defs>${def('dwl', ['#F4F8FF', '#DEE8F7'], [0, 1], 1) + def('ds1', ['#FDFEFF', '#D9E4F5'], [0, 1], 1) + def('ds2', ['#F1F6FE', '#CBD9EF'], [0, 1], 1) + def('dk', ['#1D4C9F', '#0A2152'], [0, 1], 1) + def('dgl', ['#0A1E4B', '#143878'], [0, 1], 1) + def('dg2', ['#1C4A9C', '#0F2C66'], [0, 1], 1) + def('dc1', ['#B6C7E3', '#FFFFFF', '#EAF1FC', '#9DB2D6'], [0, 0.32, 0.6, 1]) + def('dc2', ['#C3D1E9', '#FFFFFF', '#E4ECF9', '#AABCDB'], [0, 0.32, 0.62, 1]) + def('dst0', ['#EDF3FD', '#CFDCF0'], [0, 1], 1) + def('dst1', ['#E4ECF9', '#C2D1E9'], [0, 1], 1) + def('dst2', ['#DAE5F6', '#B5C6E2'], [0, 1], 1) + def('dli', ['#FFFFFF', '#DFE8F6'], [0, 1], 1)}<radialGradient id="dsp" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="dsh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#5D7AAE" stop-opacity=".34"/><stop offset="1" stop-color="#5D7AAE" stop-opacity="0"/></radialGradient></defs><path fill-rule="evenodd" d="M0 0H${w}V${h}H0Z${hole}" fill="url(#dwl)"/><g clip-path="url(#dcl)">${g}<rect x="${f(lx - 90)}" y="${f(ly - fan - 110)}" width="${f(lw + 180)}" height="${f(gy - ly + fan + 150)}" fill="url(#dsh)"/></g><clipPath id="dcl"><path clip-rule="evenodd" d="M0 0H${w}V${h}H0Z${hole}"/></clipPath>${v}${q}<rect x="${f(lx)}" y="${f(ly)}" width="${f(lw)}" height="${li}" fill="url(#dli)"/><path d="M${f(lx)} ${f(ly + 0.8)}h${f(lw)}" stroke="#fff" stroke-width="1.6"/><path d="M${f(lx)} ${f(ly + li)}h${f(lw)}" stroke="#A9BCDC" stroke-width="1.4"/><path d="M${f(lx + 8)} ${f(ly + li - 6)}h${f(lw - 16)}" stroke="#C9D6EA" stroke-width="1.2"/>${cX.map(col).join('')}${sp}<path class="spl" d="M${cx - 10} ${gy}h20l${f(W * 0.34)} ${f(h - gy)}h-${f(W * 0.68 + 20)}z" fill="url(#dsp)"/></svg>`,
  };
}

const SIGN_IN_FIELDS = {
  in: () =>
    `<h1 class="sro">Sign in to the NAIR.AI admin panel</h1><div class="p1"><label for="lge">Email</label><input id="lge" data-f="em" type="email" autocomplete="username" spellcheck="false" value="${escapeHtml(LG.em)}" required></div><div class="p2"><label for="lgp">Password</label><span class="pwx"><input id="lgp" data-f="pw" type="password" autocomplete="current-password" required><button type="button" class="eye" data-lg="eye" aria-pressed="false">Show</button></span><small class="cps" hidden>Caps Lock is on</small></div>`,
  code: () =>
    `<h1 class="sro">Enter your security code</h1><div class="pw2"><label for="lgc">Your six-digit security code</label><span class="cds"><input id="lgc" data-f="code" type="text" inputmode="numeric" autocomplete="one-time-code" autocorrect="off" spellcheck="false"></span><button type="button" class="pst" data-lg="paste">Paste the code</button></div>`,
  fresh: () =>
    `<h1 class="sro">Choose a new password</h1><div class="pw2"><label for="lgp">Choose a password with at least 10 characters</label><span class="pwx"><input id="lgp" data-f="password" type="password" autocomplete="new-password" required><button type="button" class="eye" data-lg="eye" aria-pressed="false">Show</button></span><small class="cps" hidden>Caps Lock is on</small></div>`,
  forgot: () =>
    `<h1 class="sro">Reset your password</h1><div class="pw2"><label for="lge">Email for the reset link</label><input id="lge" data-f="em" type="email" autocomplete="username" value="${escapeHtml(LG.em)}" required></div>`,
  sent: () =>
    `<h1 class="sro">Check your email</h1><div class="pw2 txt"><b>Check your email</b><p>If this address has an account, a link is on its way. It works for one hour.</p></div>`,
};

export const setSignIn = (v) => {
  LG = {
    ...LG,
    ...v,
  };
};

/** The logo is known before anyone signs in, because the sign-in page receives it from the server. */
let SIGN_IN_BRAND = {};

export const setBrand = (brand) => {
  SIGN_IN_BRAND = brand || {};
};

export const brandLogo = () => {
  const b = app.db ? app.db.settings.brand : SIGN_IN_BRAND;
  return b.logo ? `<img src="${escapeHtml(b.logo)}" alt="${escapeHtml(b.name || 'NAIR.AI')}">` : LOGO;
};

export function login() {
  const s = LG.s,
    w = app.root.clientWidth || innerWidth,
    h = Math.max(innerHeight, w < 760 ? 690 : 600),
    D = drawDoor(w, h);
  const leaf = (k) => `<div class="lf ${k}"><i class="pa"></i><i class="lpb"></i></div>`;
  const kn = {
    in: 'Sign in',
    code: 'Open',
    forgot: 'Send link',
    sent: 'Back',
    fresh: 'Save',
  }[s];
  app.root.innerHTML = `<div class="ad lg0"><main class="dor${D.ph ? ' ph' : ''}" style="height:${h}px;--dx:${D.x}px;--dy:${D.dy}px;--dw:${D.W}px;--dh:${D.dh}px"><div class="ds"><div class="glw"></div><div class="lvs">${leaf('l')}${leaf('r')}</div>${D.svg}<div class="lgx" style="top:${D.ly}px;height:${D.li}px">${brandLogo()}</div></div>
<form data-login="${s}" class="dfm s-${s}" novalidate><div class="fds">${SIGN_IN_FIELDS[s]()}</div>${LG.er ? `<p class="er" role="alert">${LG.er}</p>` : ''}<button class="knb pri" type="${s === 'sent' ? 'button' : 'submit'}"${s === 'sent' ? ' data-lg="back"' : ''}><svg viewBox="0 0 160 160" aria-hidden="true"><g class="ksp">${[...Array(16)].map((_, i) => `<path d="M-5 -62H5L0 -${i % 4 ? 73 : 79}Z" transform="translate(80 80) rotate(${i * 22.5})"/>`).join('')}</g></svg><span>${kn}</span></button><div class="lks">${s === 'in' ? `<a href="/">Back to the website</a><button type="button" data-lg="forgot">Forgot password?</button>` : s === 'sent' ? '' : `<button type="button" data-lg="back">Back to sign in</button>`}</div></form></main><div class="toast" role="status"></div></div>`;
  lightRays();
  const f = find('.dfm input');
  if (f && matchMedia('(hover:hover) and (pointer:fine)').matches)
    (s === 'in' && LG.em && LG.er ? find('#lgp') : f).focus();
  if (LG.er) find('.lvs').classList.add('no');
}

export function lightRays() {
  const d = find('.dor');
  if (!d) return;
  let on = [];
  const s = LG.s;
  if (s === 'in') {
    const e = find('#lge').value.trim(),
      p = find('#lgp').value,
      ok = /^\S+@\S+\.\S{2,}$/.test(e),
      n = ok ? 4 : Math.min(3, Math.ceil(e.length / 5)),
      m = Math.min(4, p.length);
    on = [0, 1, 2, 3].slice(0, n).concat([8, 7, 6, 5].slice(0, m));
    if (ok && m === 4) on.push(4);
  } else if (s === 'code') {
    const c = find('#lgc').value.replace(/\D/g, '').slice(0, 6);
    if (find('#lgc').value !== c) find('#lgc').value = c;
    on = [0, 8, 1, 7, 2, 6, 3, 5].slice(0, Math.round((c.length * 8) / 6));
    if (c.length === 6) on.push(4);
  } else if (s === 'sent') on = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  else {
    const ok =
      s === 'fresh' ? find('#lgp').value.length >= 10 : /^\S+@\S+\.\S{2,}$/.test(find('#lge').value.trim());
    on = ok ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : [];
  }
  findAll('.ry,.pn').forEach((r) => r.classList.toggle('on', on.includes(+r.dataset.k)));
  d.classList.toggle('rdy', on.includes(4));
}

function copyDoor() {
  const d = find('.dor');
  if (!d) return null;
  const n = d.cloneNode(true);
  findIn(n, '.dfm').forEach((e) => e.remove());
  n.setAttribute('aria-hidden', 'true');
  n.removeAttribute('role');
  const o = document.createElement('div');
  o.className = 'ad dov';
  o.append(n);
  return o;
}

const findIn = (n, q) => [...n.querySelectorAll(q)];

function openDoors(o) {
  if (!o) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.body.append(o);
  doorOpensAt = currentTime() + (calm ? 300 : 1900);
  const D = o.firstElementChild,
    x = parseFloat(D.style.getPropertyValue('--dx')) + parseFloat(D.style.getPropertyValue('--dw')) / 2,
    y = parseFloat(D.style.getPropertyValue('--dy')) + parseFloat(D.style.getPropertyValue('--dh')) * 0.42;
  D.style.transformOrigin = x + 'px ' + y + 'px';
  findIn(o, '.ry,.pn').forEach((r) => r.classList.add('on'));
  D.classList.add('rdy');
  requestAnimationFrame(() => requestAnimationFrame(() => o.classList.add(calm ? 'qk' : 'go')));
  setTimeout(() => o.remove(), calm ? 320 : 1950);
}

export const onResize = () => {
  if (app.user || !find('.dor')) return;
  clearTimeout(app.view.rz);
  app.view.rz = setTimeout(() => {
    const v = findAll('.dfm input').map((i) => i.value),
      w = find('.dor').clientWidth,
      F = document.activeElement;
    if (
      Math.abs(w - app.root.clientWidth) < 2 &&
      (!matchMedia('(hover:hover) and (pointer:fine)').matches || (F && F.closest('.dfm')))
    )
      return;
    const a = document.activeElement && document.activeElement.id;
    login();
    findAll('.dfm input').forEach((i, k) => (i.value = v[k] || ''));
    lightRays();
    a && find('#' + a) && find('#' + a).focus();
  }, 180);
};

/** Opens the doors and shows the panel. */
async function enter() {
  await reload();
  LG = {
    s: 'in',
    em: app.user.em,
    er: '',
  };
  const dv = copyDoor();
  app.route = (path() === 'login' ? 'home' : path()).split('/');
  shell();
  openDoors(dv);
  if (!app.user.toured)
    setTimeout(
      () => {
        if (app.user)
          modal(
            'Welcome, ' + app.user.n.split(' ')[0],
            '<p>Take two minutes to see how the panel works. The tour shows only the areas you can open.</p>',
            () => {
              setTimeout(() => actions.tour('all'));
              return true;
            },
            'Start the tour',
          );
      },
      Math.max(500, doorOpensAt - currentTime()),
    );
  if (!app.user.toured) {
    app.user.toured = 1;
    save();
  }
}

/** Back to the sign-in page, for example after a quiet time. */
export function showSignIn(message = '') {
  stopTour();
  clearState();
  app.view = {};
  app.timers.splice(0).forEach((f) => f());
  LG = {
    s: 'in',
    em: LG.em,
    er: message,
  };
  login();
}

actions.out = async () => {
  await save();
  await api('/api/auth/logout', {
    method: 'POST',
  }).catch(() => {});
  app.realUser = null;
  showSignIn();
};

const SIGN_IN_STEPS = {
  async in(v) {
    LG.em = v.em;
    const r = await api('/api/auth/login', {
      method: 'POST',
      json: {
        email: v.em,
        password: v.pw,
      },
    });
    if (r.step === 'code') {
      LG.s = 'code';
      LG.er = '';
      return login();
    }
    return enter();
  },
  async code(v) {
    await api('/api/auth/code', {
      method: 'POST',
      json: {
        code: v.code,
      },
    });
    return enter();
  },
  async forgot(v) {
    LG.em = v.em;
    await api('/api/auth/forgot', {
      method: 'POST',
      json: {
        email: v.em,
      },
    });
    LG.s = 'sent';
    LG.er = '';
    login();
  },
  async fresh(v) {
    const r = await api('/api/auth/password', {
      method: 'POST',
      json: {
        link: LG.link,
        password: v.password,
      },
    });
    history.replaceState(null, '', '/admin');
    LG = {
      s: 'in',
      em: r.email,
      er: '',
    };
    login();
    toast('Your password is saved. Please sign in.');
  },
};

export async function submitSignIn(kind, v) {
  const b = find('.knb');
  if (b.disabled) return;
  b.disabled = true;
  try {
    await SIGN_IN_STEPS[kind](v);
  } catch (error) {
    LG.er = escapeHtml(error.message);
    if (error.status === 410) LG.s = kind === 'fresh' ? 'forgot' : 'in';
    login();
  }
}
