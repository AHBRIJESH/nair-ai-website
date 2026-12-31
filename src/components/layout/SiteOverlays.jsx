'use client';

import React from 'react';
import ConnectionBar from '@/components/layout/ConnectionBar';
import storage from '@/lib/client/storage';
import { calm } from '@/lib/client/motion';
import { submit, newId, chatRequest } from '@/lib/client/api';
import { visitId, clearVisit, startVisitRecorder } from '@/lib/client/visit';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const tidy = (t, first) => {
  t = t
    .replace(/\r/g, '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/^#{1,6} +/gm, '')
    .replace(/^( *)[*-] +/gm, '$1• ')
    .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '$1 ($2)')
    .replace(/ +$/gm, '')
    .replace(/\n{3,}/g, '\n\n');
  if (!first)
    t = t.replace(
      /^(Hello|Hi|Good (morning|afternoon|evening))! How may I assist you today\?\s*\n+(?=\S)/,
      '',
    );
  return t.trim();
};
class ChatConnection {
  constructor(url) {
    this.url = url;
    this.q = null;
  }
  open() {
    if (this.w && this.w.readyState < 2) return;
    let w;
    try {
      w = new WebSocket(this.url);
    } catch (e) {
      this.w = null;
      return;
    }
    this.w = w;
    w.onopen = () => {
      if (this.w === w && this.q && !this.q.sent) this.push();
    };
    w.onmessage = (e) => {
      if (this.w !== w) return;
      let d;
      try {
        d = JSON.parse(e.data);
      } catch (x) {
        return;
      }
      const q = this.q;
      if (!q || !q.sent) return;
      this.arm();
      if (d.type === 'token') {
        q.a += d.content || '';
        q.tok(q.a);
      } else if (d.type === 'done') this.end(!!q.a.trim());
      else if (d.type === 'error') this.end(false);
    };
    w.onclose = () => {
      if (this.w !== w) return;
      this.w = null;
      const q = this.q;
      if (!q) return;
      if (!q.a && !q.again) {
        q.again = 1;
        q.sent = 0;
        setTimeout(() => {
          if (this.q === q) this.open();
        }, 500);
      } else this.end(false);
    };
  }
  arm(ms) {
    clearTimeout(this.t);
    this.t = setTimeout(() => this.end(false), ms || 20000);
  }
  push() {
    this.q.sent = 1;
    this.w.send(JSON.stringify({ message: this.q.m, history: this.q.h }));
  }
  end(ok) {
    clearTimeout(this.t);
    const q = this.q;
    this.q = null;
    if (!ok && this.w) {
      const w = this.w;
      this.w = null;
      try {
        w.close();
      } catch (e) {}
    }
    if (q) q.end(ok, q.a);
  }
  ask(m, h, tok, end) {
    this.drop();
    this.q = { m, h, tok, end, a: '' };
    this.arm(25000);
    if (this.w && this.w.readyState === 1) this.push();
    else {
      if (this.w && this.w.readyState > 1) this.w = null;
      this.open();
    }
  }
  drop() {
    if (!this.q) return;
    this.q = null;
    clearTimeout(this.t);
    const w = this.w;
    this.w = null;
    if (w)
      try {
        w.close();
      } catch (e) {}
  }
  close() {
    this.drop();
    const w = this.w;
    this.w = null;
    if (w)
      try {
        w.close();
      } catch (e) {}
  }
}
const TABS = [
  ['terms', 'Terms & Conditions'],
  ['privacy', 'Privacy Policy'],
  ['cookies', 'Cookie Policy'],
  ['accessibility', 'Accessibility'],
  ['ai-disclaimer', 'AI Disclaimer'],
];

export default class SiteOverlays extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = {
      busy: false,
      ck: false,
      more: false,
      an: false,
      rec: false,
      ld: false,
      sent: false,
      lg: '',
      chat: false,
      cm: [],
      cq: '',
      typ: false,
      nx: [13, 5, 18],
      cc: 'US',
      name: '',
      email: '',
      phone: '',
      query: '',
      ok: false,
      er: '',
      live: false,
      vo: false,
      vs: 'ask',
      vi: '',
      vt: '',
      vl: null,
      ve: '',
      rc: false,
      rs: 0,
      rw: [],
      rn: '',
      pi: -1,
      hi: -1,
      hs: '',
      hn: '',
      aw: false,
      awv: '',
      awe: false,
      un: 0,
      tk: 0,
      tx: false,
    };
  }
  componentDidMount() {
    this.brain = new ChatConnection(this.context.site.chatUrl);
    const p = this.props;
    if (/[?&]cms=/.test(location.search)) return;
    this.setState({ live: true, tx: storage.get('nairq', 0) > Date.now() - 864e5 });
    if (!calm())
      this.ti = setInterval(() => {
        const state = this.state;
        if (!this.th && !document.hidden && !state.chat && !state.vo && !state.tx)
          this.setState({ tk: state.tk + 1 });
      }, 5200);
    this.ev = (e) => {
      const d = e.detail;
      d === 'voice'
        ? (clearTimeout(this.tc),
          this.vEnd(),
          this.setState({ chat: false, vo: true, vs: 'ask', vi: '', vt: '', vl: null }))
        : d === 'cookies'
          ? this.setState({ ck: true, more: true })
          : d === 'lead'
            ? this.setState({ ld: true })
            : this.setState({ lg: d });
    };
    addEventListener('nair', this.ev);
    this.esc = (e) => {
      if (e.key === 'Escape') {
        this.vEnd();
        this.rEnd();
        this.setState({ lg: '', ld: false, chat: false });
        storage.set('hop', 0);
      }
    };
    this.vh = () => {
      if (document.hidden) this.rEnd();
      if (document.hidden && this.state.vo && this.state.vs !== 'ask') this.vStop('idle');
    };
    document.addEventListener('visibilitychange', this.vh);
    document.addEventListener('keyup', this.esc);
    this.back();
    const c = storage.get('consent', null);
    if (c) this.start(c);
    else this.t0 = setTimeout(() => this.setState({ ck: true }), 900);
    const now = Date.now();
    let st = storage.get('start', 0);
    if (!st || now - st > 18e5) {
      st = now;
      storage.set('start', st);
      storage.set('asked', false);
    }
    const quiet = [
      'Book a meeting',
      'Contact us',
      'Visitor sessions',
      'Session replay',
      'Proposal draft',
    ].includes(p.page);
    const { site } = this.context;
    if (!quiet && !storage.get('asked', false) && site.ask !== false && site.feat.delay !== '0') {
      const tryIt = () => {
        const state = this.state;
        if (state.ck || state.lg || state.chat || state.vo || storage.get('asked', false)) {
          this.t1 = setTimeout(tryIt, 4000);
          return;
        }
        storage.set('asked', true);
        this.setState({ ld: true });
      };
      this.t1 = setTimeout(tryIt, Math.max(4000, (+site.feat.delay || 30) * 1000 - (now - st)));
    }
  }
  logT(t, R, via) {
    const unanswered =
      !!t &&
      !R.bad &&
      /(don.t|do not) have (access|information|pricing|specific|details)|couldn.t find|not (available|listed) in/i.test(
        R.a,
      );
    if (!this.tid) this.tid = newId('K');
    this.chat({
      action: 'log',
      via,
      name: (storage.get('visitor', null) || {}).name,
      want: !!R.hu,
      unanswered,
      messages: [
        [1, t || '(voice message without words)'],
        [0, R.a],
      ],
    });
  }
  chat(body) {
    return chatRequest(this.tid, { page: location.pathname, visit: visitId(), ...body });
  }
  questions() {
    return this.context.site.qa;
  }
  feat() {
    return this.context.site.feat.hand !== false;
  }
  hold() {
    this.hx = 0;
    this.hw = Date.now();
    storage.set('hid', this.tid);
    storage.set('hop', 1);
    this.setState({ hs: 'wait', hn: '', aw: false });
    this.chat({ action: 'ask' })
      .then((o) => {
        this.hx = o.staff.length;
        this.setState({ aw: o.away });
        this.poll();
      })
      .catch(() => this.setState({ aw: true }));
  }
  poll() {
    clearInterval(this.hq);
    this.hq = setInterval(() => this.sync(), 1500);
    this.sync();
  }
  async sync() {
    if (this.syncing) return;
    this.syncing = true;
    try {
      const o = await this.chat({ action: 'poll' });
      if (!this.state.hs) return;
      const add = o.staff
        .slice(this.hx || 0)
        .map((m) => (m[0] === 2 ? { p: m[2] || 'Our team', t: m[1] } : { s: 1, t: m[1] }));
      this.hx = o.staff.length;
      const on = o.h === 'on' || o.h === 'wait',
        state = this.state,
        ty = o.typing,
        aw = o.h === 'wait' && (state.aw || Date.now() - this.hw > 6e4);
      if (
        add.length ||
        state.hs !== (on ? o.h : '') ||
        state.hn !== (o.hn || '') ||
        state.typ !== ty ||
        state.aw !== aw
      )
        this.setState((x) => ({
          cm: [...x.cm, ...add],
          hs: on ? o.h : '',
          hn: o.hn || '',
          typ: ty,
          aw,
          un: x.chat ? 0 : x.un + add.filter((a) => a.p).length,
          tk: add.length && !x.chat ? x.tk + 1 : x.tk,
        }));
      if (!on) {
        clearInterval(this.hq);
        storage.set('hid', null);
      }
    } catch (e) {
      /* the next poll tries again */
    } finally {
      this.syncing = false;
    }
  }
  async back() {
    const id = storage.get('hid', null);
    if (!id) return;
    this.tid = id;
    let o = null;
    try {
      o = await this.chat({ action: 'resume' });
    } catch (e) {
      /* the talk has ended */
    }
    if (!o || !/^(wait|on)$/.test(o.h || '')) {
      this.tid = null;
      storage.set('hid', null);
      return;
    }
    this.hx = o.staff.length;
    this.hw = Date.now();
    this.setState({
      hs: o.h,
      hn: o.hn || '',
      chat: !!storage.get('hop', 0),
      cm: o.messages.map((m) =>
        m[0] === 1
          ? { m: 1, t: m[1] }
          : m[0] === 2
            ? { p: m[2] || 'Our team', t: m[1] }
            : m[0] === 3
              ? { s: 1, t: m[1].replace('The visitor', 'You') }
              : { t: m[1] },
      ),
    });
    this.poll();
  }
  hEnd() {
    this.chat({ action: 'end' }).catch(() => {});
    clearInterval(this.hq);
    storage.set('hid', null);
    this.setState((x) => ({
      hs: '',
      hn: '',
      aw: false,
      typ: false,
      cm: [...x.cm, { s: 1, t: 'You are back with Nair' }],
    }));
  }
  away(e) {
    e.preventDefault();
    const state = this.state,
      em = state.awv.trim();
    if (!/^\S+@\S+\.\S+$/.test(em)) return this.setState({ awe: true });
    const w = storage.get('visitor', null) || {};
    this.chat({ action: 'email', email: em, name: w.name }).catch(() => {});
    clearInterval(this.hq);
    storage.set('hid', null);
    this.setState((x) => ({
      hs: '',
      aw: false,
      awe: false,
      cm: [...x.cm, { s: 1, t: 'Thank you. Your request is with our team.' }],
    }));
  }
  past() {
    return this.state.cm
      .filter((m) => (m.m || (!m.s && !m.p && !m.bad)) && (m.t || '').trim() && !m.st)
      .slice(-16)
      .map((m) => ({ role: m.m ? 'user' : 'assistant', content: m.t.slice(0, 1500) }));
  }
  begin(t, done) {
    const h = this.past(),
      first = !h.some((m) => m.role === 'assistant');
    let last = 0;
    this.brain.ask(
      t,
      h,
      (a) => {
        const n = performance.now();
        if (n - last < 45) return;
        last = n;
        const x = tidy(a, first);
        if (!x) return;
        this.setState((o) => {
          const c = [...o.cm],
            l = c[c.length - 1];
          if (l && l.st) c[c.length - 1] = { ...l, t: x };
          else c.push({ t: x, st: 1 });
          return { typ: false, cm: c };
        });
      },
      (ok, a) => {
        const x = tidy(a, first);
        const R = ok
          ? { a: x }
          : {
              a: x
                ? x + '\n\nThe connection stopped before I could finish. Please ask me again.'
                : 'I cannot reach the assistant right now. Please try again in a moment, or talk to a person.',
              l: ['/contact', 'Talk to a person'],
              bad: 1,
            };
        if (ok && /book|schedul|appointment|consultation/i.test(t) && /provide|share|full name/i.test(a))
          R.l = null;
        this.setState((o) => {
          const c = o.cm.filter((m) => !m.st);
          c.push({ t: R.a, l: R.l || null, bad: R.bad });
          return { typ: false, busy: false, cm: c };
        });
        done && done(R);
      },
    );
  }
  say(q, i, ex) {
    if (this.state.hs) {
      const x = q.trim() || (ex ? '(voice message without words)' : '');
      if (!x) return;
      this.chat({ action: 'say', text: x }).catch(() =>
        this.setState((o) => ({
          cm: [
            ...o.cm,
            { s: 1, t: 'That message did not reach us. Please check your connection and send it again.' },
          ],
        })),
      );
      this.setState((o) => ({ cm: [...o.cm, { m: 1, t: q.trim(), ...(ex || {}) }], cq: '', rn: '' }));
      return;
    }
    clearTimeout(this.tc);
    const t = q.trim();
    if ((!t && !ex) || (this.state.typ && !this.state.busy)) return;
    if (this.state.busy) {
      this.brain.drop();
      this.setState((o) => ({ busy: false, typ: false, cm: o.cm.map((m) => (m.st ? { t: m.t } : m)) }));
    }
    this.hush();
    const via = ex ? 'Voice message' : 'Typed',
      W = t
        ? this.rep(t)
        : {
            a: 'I could not make out any words in that message. Please try again a little closer to the microphone, or type your question.',
          };
    if (!t || W.hu) {
      this.logT(t, W, via);
      if (W.hu) this.th0 = setTimeout(() => this.hold(), calm() ? 50 : 950);
      this.setState((o) => ({ cm: [...o.cm, { m: 1, t, ...(ex || {}) }], cq: '', typ: true, rn: '' }));
      this.tc = setTimeout(
        () => this.setState((o) => ({ typ: false, cm: [...o.cm, { t: W.a, l: W.l || null }] })),
        calm() ? 0 : 700,
      );
      return;
    }
    this.begin(t, (R) => this.logT(t, R, via));
    this.setState((o) => ({
      cm: [...o.cm, { m: 1, t, ...(ex || {}) }],
      cq: '',
      typ: true,
      busy: true,
      rn: '',
      nx: o.nx.map((n) => (n + 3) % this.questions().length),
    }));
  }
  hush() {
    if (this.au) {
      this.au.pause();
      this.au = null;
    }
    if (window.speechSynthesis && this.state.hi >= 0) speechSynthesis.cancel();
    if (this.state.pi >= 0 || this.state.hi >= 0) this.setState({ pi: -1, hi: -1 });
  }
  play(i, u) {
    const was = this.state.pi === i;
    this.hush();
    if (was) return;
    const a = (this.au = new Audio(u));
    a.onended = () => {
      if (this.au === a) {
        this.au = null;
        this.setState({ pi: -1 });
      }
    };
    a.play()
      .then(() => this.setState({ pi: i }))
      .catch(() => {});
  }
  hear(i, t) {
    const was = this.state.hi === i;
    this.hush();
    if (was || !window.speechSynthesis) return;
    const P = this.voice(t),
      n = (this.hn = (this.hn || 0) + 1);
    P[P.length - 1].onend = () => {
      if (this.hn === n) this.setState({ hi: -1 });
    };
    speechSynthesis.cancel();
    this.us = P;
    P.forEach((u) => speechSynthesis.speak(u));
    this.setState({ hi: i });
  }
  async rGo() {
    if (this.rb || this.state.rc || this.state.typ) return;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR)
      return this.setState({
        rn: 'This browser cannot turn speech into text yet. Please use Chrome, Edge or Safari, or type your question.',
      });
    this.hush();
    this.rb = 1;
    const n = (this.rk = (this.rk || 0) + 1);
    this.rx = '';
    this.ri = '';
    this.rl = [];
    this.rerr = '';
    this.rlv = 0.15;
    this.setState({ rn: '' });
    if (!matchMedia('(hover:none)').matches && window.MediaRecorder && navigator.mediaDevices) {
      try {
        const st = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (this.rk !== n) {
          st.getTracks().forEach((t) => t.stop());
          return;
        }
        this.rst = st;
        const c = [],
          m = (this.mr = new MediaRecorder(st));
        m.ondataavailable = (e) => {
          if (e.data.size) c.push(e.data);
        };
        this.rblob = () =>
          new Promise((r) => {
            const f = () => r(c.length ? URL.createObjectURL(new Blob(c, { type: m.mimeType })) : '');
            if (m.state === 'inactive') return f();
            m.onstop = f;
            m.stop();
          });
        m.start();
        try {
          const A = (this.ac = new (window.AudioContext || window.webkitAudioContext)()),
            z = A.createAnalyser(),
            d = new Uint8Array((z.fftSize = 512));
          A.createMediaStreamSource(st).connect(z);
          this.rlev = () => {
            z.getByteTimeDomainData(d);
            let q = 0;
            for (const v of d) q = Math.max(q, Math.abs(v - 128));
            return Math.min(1, q / 70);
          };
        } catch (e) {}
      } catch (e) {
        this.rb = 0;
        if (this.rk === n)
          this.setState({
            rn:
              e.name === 'NotFoundError'
                ? 'No microphone was found. Connect one, or type your question.'
                : 'The microphone is blocked. Allow it in your browser’s site settings, or type your question.',
          });
        return;
      }
    }
    this.rb = 0;
    const go = () => {
      const r = (this.rsr = new SR());
      r.lang = 'en-US';
      r.continuous = true;
      r.interimResults = true;
      let fin = '';
      r.onresult = (e) => {
        fin = [...e.results].map((x) => x[0].transcript).join(' ');
        this.ri = (this.rx + ' ' + fin).trim();
        this.rlv = 1;
      };
      r.onerror = (e) => {
        this.rerr = e.error;
      };
      r.onend = () => {
        this.rx = this.ri;
        if (this.rk !== n) return;
        if (this.rdone) return this.rdone();
        if (/not-allowed|service-not-allowed|audio-capture|network|language/.test(this.rerr)) {
          const bad = this.rerr;
          this.rEnd();
          return this.setState({
            rn: /not-allowed/.test(bad)
              ? 'The microphone is blocked. Allow it in your browser’s site settings, or type your question.'
              : bad === 'audio-capture'
                ? 'No microphone was found. Connect one, or type your question.'
                : 'Speech is not available right now. Check your connection, or type your question.',
          });
        }
        this.rq = setTimeout(() => {
          if (this.rk === n && !this.rdone)
            try {
              go();
            } catch (e) {}
        }, 200);
      };
      r.start();
    };
    try {
      go();
    } catch (e) {
      this.rEnd();
      return;
    }
    this.r0 = Date.now();
    this.setState({ rc: true, rs: 0, rw: [] });
    this.rv = setInterval(() => {
      this.rlv *= 0.8;
      this.rl.push(this.rlev ? this.rlev() : Math.max(0.12, this.rlv * (0.5 + Math.random() * 0.5)));
      const q = Math.floor((Date.now() - this.r0) / 1000);
      this.setState({ rs: q, rw: this.rl.slice(-26) });
      if (q >= 60) this.rYes();
    }, 120);
  }
  async rYes() {
    if (!this.state.rc || this.rdone) return;
    const n = this.rk;
    clearInterval(this.rv);
    clearTimeout(this.rq);
    const u = this.rblob ? await this.rblob() : '';
    if (this.rk !== n) return;
    await new Promise((r) => {
      this.rdone = r;
      setTimeout(r, 1500);
      try {
        this.rsr.stop();
      } catch (e) {
        r();
      }
    });
    if (this.rk !== n) return;
    const d = Math.max(1, Math.round((Date.now() - this.r0) / 1000)),
      L = this.rl.length ? this.rl : [0.2],
      w = [...Array(26).keys()].map((i) => L[Math.floor((i * L.length) / 26)]),
      t = this.ri;
    this.rEnd();
    this.say(t, null, { v: 1, u, d, w });
  }
  rEnd() {
    this.rk = (this.rk || 0) + 1;
    this.rb = 0;
    clearInterval(this.rv);
    clearTimeout(this.rq);
    const r = this.rsr;
    this.rsr = null;
    if (r) {
      r.onend = r.onresult = r.onerror = null;
      try {
        r.abort();
      } catch (e) {}
    }
    if (this.mr && this.mr.state !== 'inactive')
      try {
        this.mr.stop();
      } catch (e) {}
    this.mr = null;
    if (this.rst) this.rst.getTracks().forEach((t) => t.stop());
    this.rst = null;
    if (this.ac) this.ac.close().catch(() => {});
    this.ac = null;
    this.rlev = null;
    this.rblob = null;
    this.rdone = null;
    if (this.state.rc) this.setState({ rc: false, rs: 0, rw: [] });
  }
  vEl(el) {
    this.vsvg = el;
    cancelAnimationFrame(this.vf);
    if (!el) return;
    const R = [...el.querySelectorAll('.vr')];
    this.vb = 0;
    const mo = el.querySelector('.nmo'),
      ms = el.querySelector('.nms');
    const set = (l) =>
      R.forEach((r, i) => r.setAttribute('transform', 'translate(0 -68) scale(1 ' + l(i).toFixed(3) + ')'));
    if (calm() || !this.state.live) {
      set((i) => 1 - Math.abs(i - 3) * 0.14);
      return;
    }
    const t0 = performance.now(),
      cur = R.map(() => 0.4);
    const f = (n) => {
      const t = (n - t0) / 1000,
        v = this.state.vs;
      this.vb *= 0.93;
      R.forEach((r, i) => {
        const d = Math.abs(i - 3);
        const g =
          v === 'speak'
            ? 0.42 +
              0.34 * Math.abs(Math.sin(t * 5.1 + i * 1.7) * Math.sin(t * 2.3 + i)) +
              this.vb * (0.5 - d * 0.08)
            : v === 'listen'
              ? 0.36 + 0.05 * Math.sin(t * 2 - d * 0.7) + this.vb * (0.75 - d * 0.12)
              : v === 'think'
                ? 0.34 + 0.4 * Math.max(0, Math.sin(t * 5 - i * 0.75))
                : 0.3;
        cur[i] += (g - cur[i]) * 0.2;
      });
      set((i) => cur[i]);
      const sp = v === 'speak',
        o = sp ? 1.5 + 7 * Math.abs(Math.sin(t * 9.3) * Math.sin(t * 3.1 + 1)) : 0;
      mo.setAttribute('ry', o.toFixed(1));
      ms.style.opacity = sp ? 0 : 1;
      this.vf = requestAnimationFrame(f);
    };
    this.vf = requestAnimationFrame(f);
  }
  voice(t) {
    const vs = speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang)),
      pick =
        [/natural/i, /google us english/i, /samantha|ava|allison/i, /aria|jenny/i]
          .map((r) => vs.find((v) => r.test(v.name) && /US/i.test(v.lang)))
          .find(Boolean) ||
        vs.find((v) => /US/i.test(v.lang)) ||
        vs[0];
    const parts = (t.match(/[^.!?]+(?:[.!?]+(?=\s|$)|[.!?](?=\S)[^.!?]*)*[.!?]*/g) || [t])
      .map((x) => x.trim())
      .filter(Boolean);
    return parts.map((p) => {
      const u = new SpeechSynthesisUtterance(
        p
          .replace(/NAIR\.AI/g, 'Nair A.I.')
          .replace(/\bAI\b/g, 'A.I.')
          .replace('A.I..', 'A.I.'),
      );
      if (pick) u.voice = pick;
      u.lang = 'en-US';
      u.rate = 1.02;
      return u;
    });
  }
  vStop(to) {
    clearTimeout(this.vw);
    clearTimeout(this.vq);
    this.vn = (this.vn || 0) + 1;
    const r = this.sr;
    this.sr = null;
    if (r) {
      r.onend = r.onresult = r.onerror = null;
      try {
        r.abort();
      } catch (e) {}
    }
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (to) this.setState({ vs: to });
  }
  vEnd() {
    this.vStop();
    if (this.state.vo && this.brain && this.brain.q) {
      this.brain.drop();
      this.setState((x) => ({ busy: false, typ: false, cm: x.cm.filter((m) => !m.st) }));
    }
    if (this.state.vo) this.setState({ vo: false, vs: 'ask', vi: '', vt: '', vl: null, ve: '' });
  }
  vStart() {
    this.brain.open();
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR || !window.speechSynthesis) {
      this.setState({
        vs: 'err',
        ve: 'This browser cannot listen yet. Please use Chrome, Edge or Safari, or type your question.',
      });
      return;
    }
    this.vm = 0;
    this.vTalk('Hello, I am Nair, the AI assistant of NAIR.AI. What would you like to know?');
  }
  vTalk(t, o = {}) {
    this.vStop('speak');
    const n = this.vn;
    this.vlast = t;
    this.setState({ vt: t, vl: o.l || null });
    const next = () => {
      if (this.vn !== n) return;
      clearTimeout(this.vw);
      if (o.end) this.vEnd();
      else this.vListen();
    };
    const P = (this.us = this.voice(t)),
      z = P[P.length - 1];
    P.forEach((u) => {
      u.onboundary = () => {
        this.vb = 1;
      };
    });
    z.onend = next;
    z.onerror = (e) => {
      if (e.error !== 'interrupted' && e.error !== 'canceled') {
        clearTimeout(this.vq);
        this.vq = setTimeout(next, 1500);
      }
    };
    P.forEach((u) => speechSynthesis.speak(u));
    this.vw = setTimeout(
      () => {
        if (this.vn === n) {
          speechSynthesis.cancel();
          next();
        }
      },
      t.length * 95 + 5000,
    );
  }
  vListen() {
    this.vStop('listen');
    const n = this.vn,
      SR = window.SpeechRecognition || window.webkitSpeechRecognition,
      r = new SR();
    this.sr = r;
    let said = '',
      bad = '';
    r.lang = 'en-US';
    r.interimResults = true;
    r.maxAlternatives = 1;
    this.setState({ vi: '' });
    r.onresult = (e) => {
      said = [...e.results]
        .map((x) => x[0].transcript)
        .join(' ')
        .trim();
      this.vb = 1;
      this.setState({ vi: said });
    };
    r.onerror = (e) => {
      bad = e.error;
    };
    r.onend = () => {
      if (this.vn !== n) return;
      this.sr = null;
      if (said) {
        this.vm = 0;
        this.setState({ vs: 'think' });
        this.vq = setTimeout(
          () => {
            if (this.vn === n) this.vHear(said);
          },
          calm() ? 0 : 450,
        );
        return;
      }
      if (/not-allowed|service-not-allowed/.test(bad))
        return this.setState({
          vs: 'err',
          ve: 'The microphone is blocked. Allow it in your browser’s site settings, then tap my face.',
        });
      if (bad === 'audio-capture')
        return this.setState({
          vs: 'err',
          ve: 'No microphone was found. Connect one and tap my face, or type your question.',
        });
      if (bad === 'network' || bad === 'language-not-supported')
        return this.setState({
          vs: 'err',
          ve: 'Speech is not available right now. Check your connection and tap my face, or type your question.',
        });
      this.vm = (this.vm || 0) + 1;
      if (this.vm >= 2) {
        this.vm = 0;
        this.setState({ vs: 'idle' });
      } else
        this.vq = setTimeout(() => {
          if (this.vn === n) this.vListen();
        }, 250);
    };
    try {
      r.start();
    } catch (e) {
      this.setState({ vs: 'idle' });
    }
  }
  rep(t) {
    const l = t
      .toLowerCase()
      .replace(/[^a-z' ]/g, ' ')
      .replace(/ +/g, ' ')
      .trim();
    let a,
      o = {},
      b = -1;
    const P = [
      [/service/, '/services', 'our services'],
      [/industr/, '/industries', 'the industries we serve'],
      [/journal|article|blog/, '/journal', 'the Journal'],
      [/calculator|savings/, '/calculator', 'the savings calculator'],
      [/about/, '/about', 'the About page'],
      [/question|faq/, '/faq', 'our questions page'],
      [/demo|action/, '/ai-in-action', 'AI in Action'],
    ];
    const go =
      /^(please )?(can you |could you )?(open|show( me)?|take me to|go to)\b/.test(l) &&
      P.find((p) => p[0].test(l));
    if (
      /^(ok |okay )?(bye|goodbye|good bye|end( the)? (call|chat)|stop|that's all|that is all|no thank(s| you))\b/.test(
        l,
      )
    ) {
      a = 'Thank you for talking with me. Goodbye.';
      o = { end: true };
    } else if (/\b(repeat|say (that|it) again|pardon)\b/.test(l) && this.vlast) {
      a = this.vlast;
      o = { again: 1 };
    } else if (/^(hi|hello|hey|good (morning|afternoon|evening))( there| nair)?$/.test(l))
      a = 'Hello. How can I help your business today?';
    else if (/^(ok |okay |great |no )?(thanks|thank you)/.test(l) && l.length < 32)
      a = 'You are welcome. What else would you like to know?';
    else if (/\b(book|schedule|appointment|meeting)\b/.test(l)) {
      a = 'You can choose a day and time on the booking page. The button is right here.';
      o = { l: ['/book', 'Book a meeting'] };
    } else if (
      this.feat() &&
      (/\b(talk|speak|chat|connect me|transfer me)( live)? (to|with)( an?| the| your| one of your)?( \w+)? ?(agent|human|person|people|someone|somebody|representative|advisor|expert|team|staff|sales|support|consultant)s?\b/.test(
        l,
      ) ||
        /\b(real|live|human) (person|agent|chat|human)\b|^(a )?(human|agent|person)( please)?$/.test(l))
    ) {
      a = 'Of course. I am asking a person from our team to join this chat. You can keep writing here.';
      o = { hu: 1 };
    } else if (
      /\b(human|real person|speak to (someone|somebody|a person)|talk to (someone|somebody|a person)|contact|phone number|call me)\b/.test(
        l,
      )
    ) {
      a = 'Of course. A person can help you. The contact button is right here.';
      o = { l: ['/contact', 'Talk to a person'] };
    } else if (go) {
      a = 'Here is ' + go[2] + '. The button is right here.';
      o = { l: [go[1], 'Open ' + go[2].replace(/^our |^the /, '')] };
    } else if (
      /\b(what|which|your|tell me).*\b(services?|offer)\b|^(your )?services$|what (do|can) (you|nair) do/.test(
        l,
      ) &&
      !/cost|price|how (much|long)/.test(l)
    ) {
      a =
        'We offer AI consulting and strategy, custom AI solutions, AI agents and automation, AI governance and security, and AI training. Which one would you like to know about?';
      o = { l: ['/services', 'See all services'] };
    } else a = '';
    return { a, b, ...o };
  }
  vHear(t) {
    const R = this.rep(t);
    if (R.hu || R.end || R.again) {
      this.logT(t, R, 'Talk live');
      this.setState((x) => ({ cm: [...x.cm, { m: 1, t }, { t: R.a, l: R.l || null }], vi: t }));
      if (R.hu) {
        this.vEnd();
        this.setState({ chat: true });
        return this.hold();
      }
      return this.vTalk(R.a, R);
    }
    const n = this.vn;
    this.begin(t, (A) => {
      this.logT(t, A, 'Talk live');
      if (this.vn === n) this.vTalk(A.a, A.bad ? A : {});
    });
    this.setState((x) => ({ cm: [...x.cm, { m: 1, t }], vi: t, vt: '', vl: null, busy: true }));
  }
  componentDidUpdate() {
    if (this.lg) {
      this.lg.scrollTop = this.lg.scrollHeight;
    }
  }
  start(c) {
    this.stop();
    this.recorder = startVisitRecorder(c);
  }
  stop() {
    if (this.recorder) this.recorder.stop();
    this.recorder = null;
  }
  componentWillUnmount() {
    if (this.brain) this.brain.close();
    this.stop();
    clearInterval(this.hq);
    clearTimeout(this.th0);
    this.vStop();
    clearInterval(this.ti);
    this.rEnd();
    if (this.vh) document.removeEventListener('visibilitychange', this.vh);
    clearTimeout(this.tc);
    clearTimeout(this.t0);
    clearTimeout(this.t1);
    if (this.ev) removeEventListener('nair', this.ev);
    if (this.esc) document.removeEventListener('keyup', this.esc);
  }
  choose(an, rec) {
    if (this.context.site.rec === false) rec = false;
    const c = { an, rec };
    storage.set('consent', c);
    submit('/api/consent', { visit: visitId(), analytics: an, recording: rec }).catch(() => {});
    if (!rec && !an) clearVisit();
    this.setState({ ck: false, an, rec });
    if (this.state.live) this.start(c);
  }
  send(ev) {
    ev.preventDefault();
    const state = this.state;
    const er = !state.name.trim()
      ? 'Please enter your name.'
      : !/^\S+@\S+\.\S+$/.test(state.email)
        ? 'Please enter a valid email address.'
        : state.phone.replace(/\D/g, '').length < 6
          ? 'Please enter a phone number we can reach.'
          : !state.query.trim()
            ? 'Please tell us what you would like help with.'
            : !state.ok
              ? 'Please tick the box so we may contact you.'
              : '';
    if (er) return this.setState({ er });
    storage.set('visitor', { name: state.name, email: state.email, query: state.query, cc: state.cc });
    this.setState({ er: '' });
    submit('/api/enquiries', {
      source: 'popup',
      name: state.name.trim(),
      email: state.email.trim(),
      phone: state.phone,
      country: state.cc,
      message: state.query.trim(),
      page: location.pathname,
      visit: visitId(),
    })
      .then(() => {
        storage.set('asked', true);
        this.setState({ sent: true });
      })
      .catch((e) => this.setState({ er: e.message }));
  }
  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      ck: state.ck,
      ckMore: state.more,
      ckLess: !state.more,
      an: state.an,
      rec: state.rec,
      tAn: (e) => update({ an: e.target.checked }),
      tRec: (e) => update({ rec: e.target.checked }),
      ckOpen: () => update({ more: true }),
      ckNo: () => this.choose(false, false),
      ckYes: () => this.choose(true, true),
      ckSave: () => this.choose(state.an, state.rec),
      seeCk: () => update({ lg: 'cookies' }),
      ld: state.ld,
      ldForm: !state.sent,
      ldH: state.sent ? 'Thank you, ' + state.name.split(' ')[0] : 'Shall we look into it for you?',
      ldP: state.sent
        ? 'Your request is with our team. A person will read it and reply.'
        : 'Leave your details and a person from NAIR.AI will reply.',
      ldX: () => {
        storage.set('asked', true);
        update({ ld: false });
      },
      ldGo: (e) => this.send(e),
      name: state.name,
      sName: (e) => update({ name: e.target.value }),
      email: state.email,
      sEmail: (e) => update({ email: e.target.value }),
      phone: state.phone,
      sPhone: (e) => update({ phone: e.target.value }),
      query: state.query,
      sQuery: (e) => update({ query: e.target.value }),
      cc: state.cc,
      sCc: (e) => update({ cc: e.target.value }),
      ok: state.ok,
      sOk: (e) => update({ ok: e.target.checked }),
      er: state.er,
      lg: !!state.lg,
      lgT: (TABS.find((t) => t[0] === state.lg) || ['', ''])[1],
      lgTabs: TABS.map((t) => ({
        n: t[1],
        cls: 'pill' + (t[0] === state.lg ? ' on' : ''),
        go: () => update({ lg: t[0] }),
      })),
      lgX: () => update({ lg: '' }),
      ...Object.fromEntries(TABS.map((t) => ['L_' + t[0].replace('-', '_'), t[0] === state.lg])),
      askBtn: state.live && !state.ck && !state.chat && !state.vo && !state.ld && !state.lg,
      tOn: !state.tx || state.un > 0,
      tK: state.tk,
      tT: state.un
        ? state.hn + ' replied. Open the chat.'
        : [
            'Hello, I am Nair. Can I help?',
            'Not sure about something? Ask Nair.',
            'Nair is ready for your question.',
            'Ask Nair anything about AI for your business.',
            'Type it, record it or say it. Nair answers.',
          ][state.tk % 5],
      tHold: () => {
        this.th = 1;
      },
      tGo: () => {
        this.th = 0;
      },
      tX: () => {
        storage.set('nairq', Date.now());
        update({ tx: true });
      },
      chat: state.chat,
      chatT: () => {
        this.vEnd();
        this.rEnd();
        this.hush();
        if (!state.chat) this.brain.open();
        storage.set('hop', state.chat ? 0 : 1);
        update({ chat: !state.chat, rn: '', un: 0 });
      },
      hNo: state.hs !== 'on',
      hOn: state.hs === 'on',
      hOff: !state.hs,
      hAct: !!state.hs,
      hI: state.hn
        .split(' ')
        .map((x) => x[0])
        .join('')
        .slice(0, 2),
      hT: state.hs === 'on' ? state.hn : 'Nair',
      hS:
        state.hs === 'on'
          ? 'From the NAIR.AI team'
          : state.hs === 'wait'
            ? state.aw
              ? 'Our team is away'
              : 'Asking a person to join'
            : 'AI assistant',
      hEl: state.hs === 'on' ? 'End chat' : 'Stop waiting',
      hEnd: () => this.hEnd(),
      hP:
        state.hs === 'on'
          ? 'Message ' + state.hn.split(' ')[0]
          : state.hs
            ? 'Add more details'
            : 'Message Nair',
      hLk: !state.hs && this.feat(),
      hCt: !state.hs && !this.feat(),
      hGo: () => this.say('I would like to talk to a person'),
      aw: state.aw && state.hs === 'wait',
      awV: state.awv,
      awE: state.awe,
      awS: (e) => update({ awv: e.target.value, awe: false }),
      awGo: (e) => this.away(e),
      live: () => {
        this.rEnd();
        this.hush();
        update({ chat: false, vo: true, vs: 'ask', vi: '', vt: '', vl: null });
        if (window.speechSynthesis) speechSynthesis.getVoices();
      },
      typing: !state.rc,
      recd: state.rc,
      rGo: () => this.rGo(),
      rNo: () => this.rEnd(),
      rYes: () => this.rYes(),
      rT: Math.floor(state.rs / 60) + ':' + String(state.rs % 60).padStart(2, '0'),
      rW: [...Array(Math.max(0, 26 - state.rw.length)).fill(0.08), ...state.rw].map((v) => ({
        h: Math.round(4 + v * 26) + 'px',
      })),
      rN: state.rc
        ? 'Your browser turns your speech into text and may use its maker’s service to do it. The recording stays on this page and NAIR.AI does not keep it.'
        : state.rn,
      vo: state.vo,
      vOpen: () => {
        update({ vo: true, vs: 'ask', vi: '', vt: '', vl: null });
        if (window.speechSynthesis) speechSynthesis.getVoices();
      },
      vX: () => this.vEnd(),
      vRef: (el) => {
        if (el !== this.vsvg) this.vEl(el);
      },
      vAsk: state.vs === 'ask',
      vOn: state.vs !== 'ask',
      vGo: () => this.vStart(),
      vS: {
        ask: 'Ask your question out loud',
        speak: 'Speaking',
        listen: 'Listening',
        think: 'One moment',
        idle: 'Tap Nair to speak',
        err: 'Voice is not available',
      }[state.vs],
      vCol: state.vs === 'listen' ? '#C8000F' : '#06142E',
      vYou:
        state.vs === 'err'
          ? ''
          : state.vi
            ? '“' + state.vi + '”'
            : state.vs === 'listen'
              ? 'Go ahead, I am listening.'
              : '',
      vSay:
        state.vs === 'err'
          ? state.ve
          : state.vs === 'ask'
            ? 'Services, cost, data safety, timelines. Speak naturally and the assistant answers aloud.'
            : state.vt,
      vLk: !!state.vl,
      vLh: state.vl ? state.vl[0] : '#',
      vLn: state.vl ? state.vl[1] : '',
      vTapL: state.vs === 'speak' ? 'Stop and listen' : state.vs === 'listen' ? 'Listening' : 'Speak',
      vTap: () => {
        if (state.vs === 'ask') this.vStart();
        else if (state.vs !== 'listen' && state.vs !== 'think' && state.live)
          window.SpeechRecognition || window.webkitSpeechRecognition ? this.vListen() : 0;
      },
      vMute: () =>
        state.vs === 'idle' || state.vs === 'err'
          ? (window.SpeechRecognition || window.webkitSpeechRecognition) && this.vListen()
          : this.vStop('idle'),
      vMl: state.vs === 'idle' || state.vs === 'err' ? 'Speak' : 'Pause',
      vType: () => {
        this.vEnd();
        update({ chat: true });
      },
      qs: state.nx
        .filter((i) => this.questions()[i])
        .map((i) => ({ q: this.questions()[i][0], go: () => this.say(this.questions()[i][0], i) })),
      sug: !state.typ && !state.busy && !state.hs,
      typ: state.typ,
      log: (el) => {
        this.lg = el;
      },
      cq: state.cq,
      sCq: (e) => {
        update({ cq: e.target.value });
        if (state.hs && Date.now() - (this.vty || 0) > 1500) {
          this.vty = Date.now();
          this.chat({ action: 'typing' }).catch(() => {});
        }
      },
      ask: (e) => {
        e.preventDefault();
        this.say(state.cq);
      },
      ms: [
        {
          t: 'Hello, I am Nair, the AI assistant of NAIR.AI. Type a message, record one, or choose Talk live. This chat is saved so our team can follow up. Answers come from AI and can be wrong. Please leave out private information.',
          f: 1,
        },
        ...state.cm,
      ].map((m, i) => ({
        t: m.v && m.t ? '“' + m.t + '”' : m.t,
        k: m.s ? 'fade hsy' : 'fade nm',
        p: !!m.p,
        pn: m.p || '',
        h: !!m.l && m.l[1] === 'Talk to a person' && this.feat() && !state.hs,
        al: m.s ? 'center' : m.m ? 'flex-end' : 'flex-start',
        bg: m.s ? 'transparent' : m.m ? '#1D4FD0' : m.p ? '#DCE9FF' : '#fff',
        c: m.s ? '#3B4A66' : m.m ? '#fff' : '#06142E',
        v: !!m.v,
        pa: !!m.u,
        play: () => this.play(i, m.u),
        pl: state.pi === i ? 'Stop' : 'Play voice message',
        pd: state.pi === i ? 'M7 5h4v14H7zM14 5h4v14h-4z' : 'M7 4l13 8-13 8z',
        w: (m.w || []).map((v) => ({ h: Math.round(4 + v * 22) + 'px' })),
        d: m.d ? Math.floor(m.d / 60) + ':' + String(m.d % 60).padStart(2, '0') : '',
        l: !!m.l && !(m.l[1] === 'Talk to a person' && this.feat()),
        lh: m.l ? m.l[0] : '#',
        ln: m.l ? m.l[1] : '',
        n: !m.m && !m.f && !m.p && !m.s,
        hl: state.hi === i ? 'Stop' : 'Listen',
        hear: () => this.hear(i, m.t),
      })),
    };
  }

  render() {
    const view = this.values();
    const { t, link } = contentFor(this.context, 'global');
    return (
      <div className="pg" style={{ background: 'transparent', minHeight: '0' }}>
        <div>
          <ConnectionBar />
        </div>
        {view.ck ? (
          <section
            className="fix card fade"
            aria-label="Cookie choices"
            style={{
              left: '20px',
              bottom: '20px',
              width: 'min(480px,calc(100vw - 40px))',
              maxHeight: 'calc(100vh - 40px)',
              overflow: 'auto',
              padding: '26px',
            }}
          >
            <h2 className="h3">{t('Your visit, your choice')}</h2>
            <p style={{ marginTop: '8px', color: '#3B4A66', fontSize: '16px' }}>
              {t(
                'We use necessary cookies to run this site. With your permission, we also measure page use and',
              )}{' '}
              <b style={{ color: '#06142E' }}>{t('record a video-style replay of your visit')}</b>{' '}
              {t(
                '(pages, time, clicks and scrolling) to improve the site and prepare a relevant proposal. What you type is masked.',
              )}
            </p>
            {view.ckMore ? (
              <div style={{ display: 'grid', gap: '12px', marginTop: '18px' }}>
                <label className="ck">
                  <input type="checkbox" checked disabled />
                  <span>
                    <b style={{ color: '#06142E' }}>{t('Necessary')}</b>
                    <br />
                    {t('Always on, so the site works.')}
                  </span>
                </label>
                <label className="ck">
                  <input type="checkbox" checked={view.an} onChange={view.tAn} />
                  <span>
                    <b style={{ color: '#06142E' }}>{t('Analytics')}</b>
                    <br />
                    {t('Which pages are opened and for how long.')}
                  </span>
                </label>
                <label className="ck">
                  <input type="checkbox" checked={view.rec} onChange={view.tRec} />
                  <span>
                    <b style={{ color: '#06142E' }}>{t('Session recording')}</b>
                    <br />
                    {t('A replay of clicks and scrolling. Form entries are masked.')}
                  </span>
                </label>
              </div>
            ) : null}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '20px' }}>
              <button
                type="button"
                className="btn line"
                style={{ minHeight: '50px', padding: '8px' }}
                onClick={view.ckNo}
              >
                {t('Reject all')}
              </button>
              <button
                type="button"
                className="btn line"
                style={{ minHeight: '50px', padding: '8px' }}
                onClick={view.ckYes}
              >
                {t('Accept all')}
              </button>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '4px 18px',
                marginTop: '8px',
              }}
            >
              {view.ckMore ? (
                <button type="button" className="go" onClick={view.ckSave}>
                  {t('Save my choices')}
                </button>
              ) : null}
              {view.ckLess ? (
                <button type="button" className="go" onClick={view.ckOpen}>
                  {t('Choose')}
                </button>
              ) : null}
              <button type="button" className="go" onClick={view.seeCk}>
                {t('Cookie policy')}
              </button>
            </div>
          </section>
        ) : null}
        {view.ld ? (
          <div className="scrim">
            <section
              role="dialog"
              aria-modal="true"
              aria-label="Tell us what you need"
              className="card fade"
              style={{
                width: 'min(560px,100%)',
                maxHeight: 'calc(100vh - 40px)',
                overflow: 'auto',
                paddingBottom: '26px',
              }}
            >
              <svg
                width="100%"
                height="64"
                viewBox="0 0 560 64"
                preserveAspectRatio="none"
                aria-hidden="true"
                style={{ display: 'block' }}
              >
                <path d="M0 0H560V22Q280 70 0 22Z" fill="#102B54" />
                <path d="M45 27h10l-5 24z" fill="#102B54" />
                <path d="M120 36h10l-5 24z" fill="#102B54" />
                <path d="M195 41h10l-5 24z" fill="#102B54" />
                <path d="M275 43h10l-5 24z" fill="#E30613" />
                <path d="M355 41h10l-5 24z" fill="#102B54" />
                <path d="M430 36h10l-5 24z" fill="#102B54" />
                <path d="M505 27h10l-5 24z" fill="#102B54" />
              </svg>
              <div style={{ padding: '4px 30px 0' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '16px',
                    alignItems: 'flex-start',
                  }}
                >
                  <div>
                    <h2 className="h2" style={{ fontSize: '32px' }}>
                      {view.ldH}
                    </h2>
                    <p style={{ color: '#3B4A66', marginTop: '6px', fontSize: '16px' }}>{view.ldP}</p>
                  </div>
                  <button
                    type="button"
                    onClick={view.ldX}
                    aria-label="Close"
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      background: '#EFF5FF',
                      display: 'grid',
                      placeItems: 'center',
                      flex: 'none',
                    }}
                  >
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                {view.ldForm ? (
                  <form
                    onSubmit={view.ldGo}
                    noValidate
                    style={{ display: 'grid', gap: '14px', marginTop: '18px' }}
                  >
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
                        gap: '14px',
                      }}
                    >
                      <label className="f">
                        {t('Your name')}
                        <input name="name" autoComplete="name" value={view.name} onChange={view.sName} />
                      </label>
                      <label className="f">
                        {t('Email')}
                        <input
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={view.email}
                          onChange={view.sEmail}
                        />
                      </label>
                    </div>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'minmax(0,1.1fr) minmax(0,1fr)',
                        gap: '14px',
                      }}
                    >
                      <label className="f">
                        {t('Country and code')}
                        <select name="country" value={view.cc} onChange={view.sCc}>
                          <option value="US">{t('United States (+1)')}</option>
                          <option value="IN">{t('India (+91)')}</option>
                          <option value="CA">{t('Canada (+1)')}</option>
                          <option value="GB">{t('United Kingdom (+44)')}</option>
                          <option value="AE">{t('United Arab Emirates (+971)')}</option>
                          <option value="AU">{t('Australia (+61)')}</option>
                          <option value="SG">{t('Singapore (+65)')}</option>
                          <option value="DE">{t('Germany (+49)')}</option>
                          <option value="FR">{t('France (+33)')}</option>
                          <option value="IE">{t('Ireland (+353)')}</option>
                          <option value="NL">{t('Netherlands (+31)')}</option>
                          <option value="ES">{t('Spain (+34)')}</option>
                          <option value="IT">{t('Italy (+39)')}</option>
                          <option value="CH">{t('Switzerland (+41)')}</option>
                          <option value="SE">{t('Sweden (+46)')}</option>
                          <option value="SA">{t('Saudi Arabia (+966)')}</option>
                          <option value="QA">{t('Qatar (+974)')}</option>
                          <option value="KW">{t('Kuwait (+965)')}</option>
                          <option value="OM">{t('Oman (+968)')}</option>
                          <option value="MY">{t('Malaysia (+60)')}</option>
                          <option value="ID">{t('Indonesia (+62)')}</option>
                          <option value="PH">{t('Philippines (+63)')}</option>
                          <option value="JP">{t('Japan (+81)')}</option>
                          <option value="KR">{t('South Korea (+82)')}</option>
                          <option value="HK">{t('Hong Kong (+852)')}</option>
                          <option value="NZ">{t('New Zealand (+64)')}</option>
                          <option value="ZA">{t('South Africa (+27)')}</option>
                          <option value="NG">{t('Nigeria (+234)')}</option>
                          <option value="KE">{t('Kenya (+254)')}</option>
                          <option value="BR">{t('Brazil (+55)')}</option>
                          <option value="MX">{t('Mexico (+52)')}</option>
                          <option value="LK">{t('Sri Lanka (+94)')}</option>
                          <option value="BD">{t('Bangladesh (+880)')}</option>
                          <option value="NP">{t('Nepal (+977)')}</option>
                        </select>
                      </label>
                      <label className="f">
                        {t('Phone number')}
                        <input
                          name="phone"
                          type="tel"
                          autoComplete="tel-national"
                          value={view.phone}
                          onChange={view.sPhone}
                        />
                      </label>
                    </div>
                    <label className="f">
                      {t('What would you like help with?')}
                      <textarea
                        name="query"
                        style={{ minHeight: '80px' }}
                        value={view.query}
                        onChange={view.sQuery}
                      />
                    </label>
                    <label className="ck">
                      <input type="checkbox" checked={view.ok} onChange={view.sOk} />
                      <span>{t('NAIR.AI may contact me about this request.')}</span>
                    </label>
                    {view.er ? (
                      <p className="err" role="alert">
                        {view.er}
                      </p>
                    ) : null}
                    <div className="row">
                      <button type="submit" className="btn red">
                        {t('Send my request')}
                      </button>
                      <button type="button" className="btn line" onClick={view.ldX}>
                        {t('Not now')}
                      </button>
                    </div>
                  </form>
                ) : null}
              </div>
            </section>
          </div>
        ) : null}
        {view.lg ? (
          <div className="scrim">
            <section
              role="dialog"
              aria-modal="true"
              aria-label="Legal information"
              className="card fade"
              style={{
                width: 'min(860px,100%)',
                maxHeight: 'calc(100vh - 40px)',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  padding: '24px 28px 0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '16px',
                }}
              >
                <div>
                  <h2 className="h2" style={{ fontSize: '34px' }}>
                    {view.lgT}
                  </h2>
                  <p className="note" style={{ marginTop: '4px' }}>
                    {t('Draft for legal review before launch.')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={view.lgX}
                  aria-label="Close"
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    background: '#EFF5FF',
                    display: 'grid',
                    placeItems: 'center',
                    flex: 'none',
                  }}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
              <div
                className="scr"
                style={{ display: 'flex', gap: '8px', padding: '16px 28px', flex: 'none' }}
              >
                {(view.lgTabs || []).map((t, i) => (
                  <button
                    key={i}
                    type="button"
                    className={t.cls}
                    style={{ whiteSpace: 'nowrap' }}
                    onClick={t.go}
                  >
                    {t.n}
                  </button>
                ))}
              </div>
              <div style={{ overflow: 'auto', padding: '0 28px 26px' }}>
                {view.L_terms ? (
                  <div className="fade">
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Using this website')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'You may use this website to learn about NAIR.AI, read our articles, try demonstrations and request a meeting. Please do not misuse the site, attempt to disrupt it or submit information you are not allowed to share.',
                      )}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Demonstrations and estimates')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'Interactive examples use fictional or sample data. Calculator results and assessment recommendations are illustrative. Actual capabilities, costs and outcomes depend on your needs, data, systems and agreed scope.',
                      )}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('No professional advice')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'Content on this site is general information. It is not legal, financial, medical or compliance advice.',
                      )}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Proposals and services')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'Services are provided only under a signed proposal or agreement. A proposal prepared after your visit is reviewed by a member of our team before it is sent to you.',
                      )}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Content ownership')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'Text, design and materials on this site belong to NAIR.AI or its licensors. You may share links to our articles.',
                      )}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Comments')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'Keep Journal comments respectful and relevant. We may remove comments that are unlawful, misleading or promotional.',
                      )}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Changes and contact')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'We may update these terms and will show the date of the latest version. Questions: info@nair.ai.',
                      )}
                    </p>
                  </div>
                ) : null}
                {view.L_privacy ? (
                  <div className="fade">
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('What we collect')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'Details you give us, such as your name, email, phone number, country, company and message. If you agree, we also collect information about how you use the site.',
                      )}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Session recording')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'Only if you turn it on. We record the pages you open, how long you stay, and your clicks and scrolling, as a visual replay. Text typed into forms is masked and is not part of the recording.',
                      )}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Voice assistant')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'Only when you press Start talking or record a voice message for Nair, our AI assistant. Your browser turns your speech into text and may use its maker’s speech service to do it. The recording stays on the page you are viewing, and NAIR.AI does not keep the sound. What you ask Nair, and the answer, are saved so our team can follow up.',
                      )}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('How we use it')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'To reply to you, arrange meetings, improve the site and prepare a relevant proposal when you have asked us to contact you. A person reviews every proposal before it is sent.',
                      )}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Sharing')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'We use service providers for hosting, email, scheduling and analytics. They may use the information only to provide those services.',
                      )}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Your choices')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'You can change or withdraw consent at any time from Cookie settings in the footer. You can ask us to access, correct or delete your information.',
                      )}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Retention')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'Retention periods for enquiries and recordings are to be confirmed by NAIR.AI before launch.',
                      )}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Contact')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>{t('info@nair.ai')}</p>
                  </div>
                ) : null}
                {view.L_cookies ? (
                  <div className="fade">
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Necessary')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'Needed for the site to work, for example to remember your cookie choice. These are always on.',
                      )}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Analytics')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t('Help us understand which pages are useful. Off until you agree.')}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Session recording')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'Creates a replay of your visit: pages, time on each page, clicks and scrolling. Form entries are masked. Off until you agree.',
                      )}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Changing your mind')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'Open Cookie settings in the footer at any time. Turning recording off stops it immediately.',
                      )}
                    </p>
                  </div>
                ) : null}
                {view.L_accessibility ? (
                  <div className="fade">
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Our aim')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t('We are designing this website toward WCAG 2.2 level AA.')}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('What that means here')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'Pages work with a keyboard, images have descriptions, text has clear contrast, and motion is reduced when your device asks for it.',
                      )}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Tell us about a problem')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'If something is hard to use, write to info@nair.ai with the page and what happened.',
                      )}
                    </p>
                  </div>
                ) : null}
                {view.L_ai_disclaimer ? (
                  <div className="fade">
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('AI can be wrong')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'The assistant on this site can give incomplete or inaccurate answers. Please check important information with our team.',
                      )}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Illustrative examples')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'Industry examples show potential applications. They are not completed client projects or promised results.',
                      )}
                    </p>
                    <h3 className="h3" style={{ marginTop: '22px' }}>
                      {t('Do not share sensitive data')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'Please keep patient, customer, financial and other confidential details out of forms and the assistant.',
                      )}
                    </p>
                  </div>
                ) : null}
              </div>
              <div
                style={{
                  padding: '16px 28px',
                  borderTop: '1px solid #C5D5EF',
                  display: 'flex',
                  justifyContent: 'flex-end',
                }}
              >
                <button type="button" className="btn red" onClick={view.lgX} style={{ minHeight: '50px' }}>
                  {t('I have read this')}
                </button>
              </div>
            </section>
          </div>
        ) : null}
        {view.askBtn ? (
          <div className="fix nl" onMouseEnter={view.tHold} onMouseLeave={view.tGo}>
            {view.tOn ? (
              <div className="nt" aria-hidden="true">
                <span key={view.tK} className="ntx" onClick={view.chatT}>
                  {view.tT}
                </span>
              </div>
            ) : null}
            {view.tOn ? (
              <button type="button" className="ntc" aria-label="Hide Nair’s messages" onClick={view.tX}>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            ) : null}
            <button
              type="button"
              className="nbt"
              aria-label="Ask Nair, the AI assistant"
              onClick={view.chatT}
            >
              <svg
                style={{
                  position: 'absolute',
                  left: '2px',
                  top: '4px',
                  width: '124px',
                  height: '124px',
                  clipPath: 'none',
                  filter: 'drop-shadow(0 12px 12px rgba(6,20,46,.28))',
                }}
                className="nsv"
                width="124"
                height="124"
                viewBox="-70 -70 140 140"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="nh" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#fff" />
                    <stop offset="1" stopColor="#D3E1F9" />
                  </linearGradient>
                  <linearGradient id="nb" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#1B4496" />
                    <stop offset="1" stopColor="#0A2152" />
                  </linearGradient>
                  <linearGradient id="nf" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#E4EDFF" />
                    <stop offset="1" stopColor="#F6F9FF" />
                  </linearGradient>
                </defs>
                <g className="bot">
                  <path d="M-48 74C-48 44 -28 31 0 31S48 44 48 74Z" fill="url(#nb)" />
                  <path d="M-15 34L0 50L15 34L9 31H-9Z" fill="#fff" />
                  <path d="M0 42L5 51L0 66L-5 51Z" fill="#E30613" />
                  <g className="bhd">
                    <path d="M-5 0L5 0L0 -19Z" transform="translate(-33 -37) rotate(-38)" fill="#0D2A6B" />
                    <path d="M-5 0L5 0L0 -19Z" transform="translate(-17 -43) rotate(-18)" fill="#0D2A6B" />
                    <path d="M-5 0L5 0L0 -22Z" transform="translate(0 -45) rotate(0)" fill="#E30613" />
                    <path d="M-5 0L5 0L0 -19Z" transform="translate(17 -43) rotate(18)" fill="#0D2A6B" />
                    <path d="M-5 0L5 0L0 -19Z" transform="translate(33 -37) rotate(38)" fill="#0D2A6B" />
                    <path d="M-55 -2C-55 -66 55 -66 55 -2" fill="none" stroke="#0D2A6B" strokeWidth="5" />
                    <rect
                      x="-53"
                      y="-45"
                      width="106"
                      height="80"
                      rx="36"
                      fill="url(#nh)"
                      stroke="#0D2A6B"
                      strokeWidth="4.500"
                    />
                    <path
                      d="M-34 -36Q0 -46 34 -36"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <rect x="-40" y="-29" width="80" height="50" rx="24" fill="url(#nf)" />
                    <g className="eyo">
                      <ellipse cx="-17" cy="-8" rx="7.500" ry="10" fill="#06142E" />
                      <circle cx="-14.300" cy="-12.500" r="2.700" fill="#fff" />
                      <circle cx="-19.500" cy="-4.500" r="1.300" fill="#fff" />
                    </g>
                    <path
                      className="eyw"
                      d="M-26 -5Q-17 -15 -8 -5"
                      fill="none"
                      stroke="#06142E"
                      strokeWidth="4.500"
                      strokeLinecap="round"
                    />
                    <ellipse cx="17" cy="-8" rx="7.500" ry="10" fill="#06142E" />
                    <circle cx="19.700" cy="-12.500" r="2.700" fill="#fff" />
                    <circle cx="14.500" cy="-4.500" r="1.300" fill="#fff" />
                    <path
                      className="nms"
                      d="M-8 7Q0 14.500 8 7"
                      fill="none"
                      stroke="#06142E"
                      strokeWidth="3.500"
                      strokeLinecap="round"
                    />
                    <ellipse cx="-30" cy="6" rx="5.500" ry="3.300" fill="#FFB3B9" />
                    <ellipse cx="30" cy="6" rx="5.500" ry="3.300" fill="#FFB3B9" />
                    <rect x="-63" y="-17" width="15" height="29" rx="7.500" fill="url(#nb)" />
                    <rect x="48" y="-17" width="15" height="29" rx="7.500" fill="url(#nb)" />
                    <path
                      d="M-56 11C-55 28 -40 33 -24 32"
                      fill="none"
                      stroke="#0D2A6B"
                      strokeWidth="3.500"
                      strokeLinecap="round"
                    />
                    <circle cx="-22" cy="32" r="5" fill="#E30613" />
                  </g>
                </g>
              </svg>
              <span className="ntag">{t('Ask Nair')}</span>
            </button>
          </div>
        ) : null}
        {view.vo ? (
          <section className="fix card fade chat" role="dialog" aria-label="Voice assistant">
            <header
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '16px 10px 0 22px',
                flex: 'none',
              }}
            >
              <div style={{ flex: '1', minWidth: '0' }}>
                <b style={{ display: 'block', font: '700 19px/1.25 Manrope,sans-serif' }}>
                  {t('Talking with Nair')}
                </b>
                <span style={{ fontSize: '14px', color: '#3B4A66' }}>{t('AI assistant of NAIR.AI')}</span>
              </div>
              <button
                type="button"
                onClick={view.vX}
                aria-label="End voice chat"
                style={{
                  width: '44px',
                  height: '44px',
                  display: 'grid',
                  placeItems: 'center',
                  borderRadius: '12px',
                  color: '#06142E',
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </header>
            <button type="button" className="vcr" aria-label={view.vTapL} onClick={view.vTap}>
              <svg ref={view.vRef} viewBox="0 0 320 178" aria-hidden="true">
                <path d="M30 150a131 131 0 0 1 260 0" fill="none" stroke="#C5D5EF" strokeWidth="1.500" />
                <g transform="translate(160 135) rotate(-81)">
                  <path
                    className="vr"
                    d="M-10 0L10 0L0 -54Z"
                    transform="translate(0 -68) scale(1 .5)"
                    fill="#102B54"
                  />
                </g>
                <g transform="translate(160 135) rotate(-54)">
                  <path
                    className="vr"
                    d="M-10 0L10 0L0 -54Z"
                    transform="translate(0 -68) scale(1 .5)"
                    fill="#102B54"
                  />
                </g>
                <g transform="translate(160 135) rotate(-27)">
                  <path
                    className="vr"
                    d="M-10 0L10 0L0 -54Z"
                    transform="translate(0 -68) scale(1 .5)"
                    fill="#102B54"
                  />
                </g>
                <g transform="translate(160 135) rotate(0)">
                  <path
                    className="vr"
                    d="M-10 0L10 0L0 -54Z"
                    transform="translate(0 -68) scale(1 .5)"
                    fill="#E30613"
                  />
                </g>
                <g transform="translate(160 135) rotate(27)">
                  <path
                    className="vr"
                    d="M-10 0L10 0L0 -54Z"
                    transform="translate(0 -68) scale(1 .5)"
                    fill="#102B54"
                  />
                </g>
                <g transform="translate(160 135) rotate(54)">
                  <path
                    className="vr"
                    d="M-10 0L10 0L0 -54Z"
                    transform="translate(0 -68) scale(1 .5)"
                    fill="#102B54"
                  />
                </g>
                <g transform="translate(160 135) rotate(81)">
                  <path
                    className="vr"
                    d="M-10 0L10 0L0 -54Z"
                    transform="translate(0 -68) scale(1 .5)"
                    fill="#102B54"
                  />
                </g>
                <defs>
                  <linearGradient id="nh" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#fff" />
                    <stop offset="1" stopColor="#D3E1F9" />
                  </linearGradient>
                  <linearGradient id="nb" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#1B4496" />
                    <stop offset="1" stopColor="#0A2152" />
                  </linearGradient>
                  <linearGradient id="nf" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#E4EDFF" />
                    <stop offset="1" stopColor="#F6F9FF" />
                  </linearGradient>
                </defs>
                <g transform="translate(160 138) scale(.95)">
                  <g className="bhd">
                    <path d="M-55 -2C-55 -66 55 -66 55 -2" fill="none" stroke="#0D2A6B" strokeWidth="5" />
                    <rect
                      x="-53"
                      y="-45"
                      width="106"
                      height="80"
                      rx="36"
                      fill="url(#nh)"
                      stroke="#0D2A6B"
                      strokeWidth="4.500"
                    />
                    <path
                      d="M-34 -36Q0 -46 34 -36"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <rect x="-40" y="-29" width="80" height="50" rx="24" fill="url(#nf)" />
                    <g className="eyo">
                      <ellipse cx="-17" cy="-8" rx="7.500" ry="10" fill="#06142E" />
                      <circle cx="-14.300" cy="-12.500" r="2.700" fill="#fff" />
                      <circle cx="-19.500" cy="-4.500" r="1.300" fill="#fff" />
                    </g>
                    <path
                      className="eyw"
                      d="M-26 -5Q-17 -15 -8 -5"
                      fill="none"
                      stroke="#06142E"
                      strokeWidth="4.500"
                      strokeLinecap="round"
                    />
                    <ellipse cx="17" cy="-8" rx="7.500" ry="10" fill="#06142E" />
                    <circle cx="19.700" cy="-12.500" r="2.700" fill="#fff" />
                    <circle cx="14.500" cy="-4.500" r="1.300" fill="#fff" />
                    <path
                      className="nms"
                      d="M-8 7Q0 14.500 8 7"
                      fill="none"
                      stroke="#06142E"
                      strokeWidth="3.500"
                      strokeLinecap="round"
                    />
                    <ellipse className="nmo" cx="0" cy="9" rx="7" ry="0" fill="#06142E" />
                    <ellipse cx="-30" cy="6" rx="5.500" ry="3.300" fill="#FFB3B9" />
                    <ellipse cx="30" cy="6" rx="5.500" ry="3.300" fill="#FFB3B9" />
                    <rect x="-63" y="-17" width="15" height="29" rx="7.500" fill="url(#nb)" />
                    <rect x="48" y="-17" width="15" height="29" rx="7.500" fill="url(#nb)" />
                    <path
                      d="M-56 11C-55 28 -40 33 -24 32"
                      fill="none"
                      stroke="#0D2A6B"
                      strokeWidth="3.500"
                      strokeLinecap="round"
                    />
                    <circle cx="-22" cy="32" r="5" fill="#E30613" />
                  </g>
                </g>
              </svg>
            </button>
            <p
              role="status"
              style={css(
                `flex:none;text-align:center;font:700 17px/1.4 Manrope,sans-serif;color:${view.vCol};padding:0 22px`,
              )}
            >
              {view.vS}
            </p>
            <div
              aria-live="polite"
              style={{ flex: '1', overflow: 'auto', padding: '14px 24px', textAlign: 'center' }}
            >
              <p style={{ fontSize: '15.500px', lineHeight: '1.5', color: '#3B4A66' }}>{view.vYou}</p>
              <p style={{ font: '600 18px/1.5 Inter,sans-serif', marginTop: '10px' }}>{view.vSay}</p>
              {view.vLk ? (
                <a className="btn red" style={{ marginTop: '16px' }} href={link(view.vLh)}>
                  {view.vLn}
                </a>
              ) : null}
            </div>
            <div style={{ flex: 'none', padding: '12px 16px 16px', borderTop: '1px solid #C5D5EF' }}>
              {view.vAsk ? (
                <>
                  <button type="button" className="btn red" style={{ width: '100%' }} onClick={view.vGo}>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="9" y="3" width="6" height="11" rx="3" />
                      <path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3" />
                    </svg>
                    {t('Start talking')}
                  </button>
                  <p className="note" style={{ marginTop: '10px', fontSize: '13.500px' }}>
                    {t(
                      'Your browser turns your speech into text and may use its maker’s service to do it. NAIR.AI does not keep the sound. Please leave out private information.',
                    )}
                  </p>
                </>
              ) : null}
              {view.vOn ? (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <button
                    type="button"
                    className="btn line"
                    style={{ minHeight: '50px', padding: '8px' }}
                    onClick={view.vMute}
                  >
                    {view.vMl}
                  </button>
                  <button
                    type="button"
                    className="btn line"
                    style={{ minHeight: '50px', padding: '8px' }}
                    onClick={view.vType}
                  >
                    {t('Type instead')}
                  </button>
                </div>
              ) : null}
            </div>
          </section>
        ) : null}
        {view.chat ? (
          <section className="fix card fade chat" role="dialog" aria-label="AI assistant">
            <header
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 10px 12px 14px',
                background: '#0D2A6B',
                color: '#fff',
                flex: 'none',
              }}
            >
              {view.hNo ? (
                <span className="nav0">
                  <svg className="" width="58" height="58" viewBox="-70 -70 140 140" aria-hidden="true">
                    <defs>
                      <linearGradient id="nh" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#fff" />
                        <stop offset="1" stopColor="#D3E1F9" />
                      </linearGradient>
                      <linearGradient id="nb" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#1B4496" />
                        <stop offset="1" stopColor="#0A2152" />
                      </linearGradient>
                      <linearGradient id="nf" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#E4EDFF" />
                        <stop offset="1" stopColor="#F6F9FF" />
                      </linearGradient>
                    </defs>
                    <g className="bot">
                      <path d="M-48 74C-48 44 -28 31 0 31S48 44 48 74Z" fill="url(#nb)" />
                      <path d="M-15 34L0 50L15 34L9 31H-9Z" fill="#fff" />
                      <path d="M0 42L5 51L0 66L-5 51Z" fill="#E30613" />
                      <g className="bhd">
                        <path
                          d="M-5 0L5 0L0 -19Z"
                          transform="translate(-33 -37) rotate(-38)"
                          fill="#0D2A6B"
                        />
                        <path
                          d="M-5 0L5 0L0 -19Z"
                          transform="translate(-17 -43) rotate(-18)"
                          fill="#0D2A6B"
                        />
                        <path d="M-5 0L5 0L0 -22Z" transform="translate(0 -45) rotate(0)" fill="#E30613" />
                        <path d="M-5 0L5 0L0 -19Z" transform="translate(17 -43) rotate(18)" fill="#0D2A6B" />
                        <path d="M-5 0L5 0L0 -19Z" transform="translate(33 -37) rotate(38)" fill="#0D2A6B" />
                        <path d="M-55 -2C-55 -66 55 -66 55 -2" fill="none" stroke="#0D2A6B" strokeWidth="5" />
                        <rect
                          x="-53"
                          y="-45"
                          width="106"
                          height="80"
                          rx="36"
                          fill="url(#nh)"
                          stroke="#0D2A6B"
                          strokeWidth="4.500"
                        />
                        <path
                          d="M-34 -36Q0 -46 34 -36"
                          fill="none"
                          stroke="#fff"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                        <rect x="-40" y="-29" width="80" height="50" rx="24" fill="url(#nf)" />
                        <g className="eyo">
                          <ellipse cx="-17" cy="-8" rx="7.500" ry="10" fill="#06142E" />
                          <circle cx="-14.300" cy="-12.500" r="2.700" fill="#fff" />
                          <circle cx="-19.500" cy="-4.500" r="1.300" fill="#fff" />
                        </g>
                        <path
                          className="eyw"
                          d="M-26 -5Q-17 -15 -8 -5"
                          fill="none"
                          stroke="#06142E"
                          strokeWidth="4.500"
                          strokeLinecap="round"
                        />
                        <ellipse cx="17" cy="-8" rx="7.500" ry="10" fill="#06142E" />
                        <circle cx="19.700" cy="-12.500" r="2.700" fill="#fff" />
                        <circle cx="14.500" cy="-4.500" r="1.300" fill="#fff" />
                        <path
                          className="nms"
                          d="M-8 7Q0 14.500 8 7"
                          fill="none"
                          stroke="#06142E"
                          strokeWidth="3.500"
                          strokeLinecap="round"
                        />
                        <ellipse cx="-30" cy="6" rx="5.500" ry="3.300" fill="#FFB3B9" />
                        <ellipse cx="30" cy="6" rx="5.500" ry="3.300" fill="#FFB3B9" />
                        <rect x="-63" y="-17" width="15" height="29" rx="7.500" fill="url(#nb)" />
                        <rect x="48" y="-17" width="15" height="29" rx="7.500" fill="url(#nb)" />
                        <path
                          d="M-56 11C-55 28 -40 33 -24 32"
                          fill="none"
                          stroke="#0D2A6B"
                          strokeWidth="3.500"
                          strokeLinecap="round"
                        />
                        <circle cx="-22" cy="32" r="5" fill="#E30613" />
                      </g>
                    </g>
                  </svg>
                </span>
              ) : null}
              {view.hOn ? (
                <span className="nav0 hav" aria-hidden="true">
                  {view.hI}
                </span>
              ) : null}
              <div style={{ flex: '1', minWidth: '0' }}>
                <b style={{ display: 'block', font: '700 20px/1.2 Manrope,sans-serif' }}>{view.hT}</b>
                <span style={{ fontSize: '13.500px', color: '#C9D8F2' }}>{view.hS}</span>
              </div>
              {view.hOff ? (
                <button type="button" className="nlive" onClick={view.live}>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.200"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4" />
                  </svg>
                  {t('Talk live')}
                </button>
              ) : null}
              {view.hAct ? (
                <button type="button" className="nlive" onClick={view.hEnd}>
                  {view.hEl}
                </button>
              ) : null}
              <button
                type="button"
                onClick={view.chatT}
                aria-label="Close chat"
                style={{
                  width: '44px',
                  height: '44px',
                  display: 'grid',
                  placeItems: 'center',
                  borderRadius: '12px',
                  color: '#fff',
                  flex: 'none',
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </header>
            <div
              ref={view.log}
              aria-live="polite"
              style={{
                flex: '1',
                overflow: 'auto',
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                background: '#F6F9FF',
              }}
            >
              {(view.ms || []).map((m, i) => (
                <div
                  key={i}
                  className={m.k}
                  style={css(`align-self:${m.al};background:${m.bg};color:${m.c}`)}
                >
                  {m.p ? <b className="hnm">{m.pn}</b> : null}
                  {m.v ? (
                    <div className="vm">
                      {m.pa ? (
                        <button type="button" aria-label={m.pl} onClick={m.play} className="vmp">
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d={m.pd} />
                          </svg>
                        </button>
                      ) : null}
                      <span className="vmb" aria-hidden="true">
                        {(m.w || []).map((b, i) => (
                          <i key={i} style={css(`height:${b.h}`)} />
                        ))}
                      </span>
                      <span style={{ fontSize: '14px' }}>{m.d}</span>
                    </div>
                  ) : null}
                  <span>{m.t}</span>
                  {m.l ? (
                    <a
                      className="btn red"
                      style={{ marginTop: '12px', minHeight: '46px', width: '100%' }}
                      href={link(m.lh)}
                    >
                      {m.ln}
                    </a>
                  ) : null}
                  {m.h ? (
                    <button
                      type="button"
                      className="btn red"
                      style={{ marginTop: '12px', minHeight: '46px', width: '100%' }}
                      onClick={view.hGo}
                    >
                      {t('Talk to a person here')}
                    </button>
                  ) : null}
                  {m.n ? (
                    <button type="button" className="nhr" onClick={m.hear}>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 0 1 0 6" />
                      </svg>
                      {m.hl}
                    </button>
                  ) : null}
                </div>
              ))}
              {view.typ ? (
                <div
                  aria-label="Typing"
                  style={{
                    alignSelf: 'flex-start',
                    background: '#fff',
                    borderRadius: '18px',
                    padding: '16px',
                    display: 'flex',
                    gap: '6px',
                  }}
                >
                  <span className="dt" />
                  <span className="dt" style={{ animationDelay: '.18s' }} />
                  <span className="dt" style={{ animationDelay: '.36s' }} />
                </div>
              ) : null}
              {view.aw ? (
                <form
                  className="nm fade"
                  style={{ background: '#fff', alignSelf: 'flex-start', display: 'grid', gap: '10px' }}
                  onSubmit={view.awGo}
                  noValidate
                >
                  <span>
                    {t(
                      'Nobody from our team is free right now. Leave your email and a person will reply to you.',
                    )}
                  </span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    aria-label="Your email"
                    placeholder="Your email"
                    value={view.awV}
                    onChange={view.awS}
                  />
                  {view.awE ? (
                    <span className="err" role="alert">
                      {t('Please enter a valid email address.')}
                    </span>
                  ) : null}
                  <button type="submit" className="btn red" style={{ minHeight: '46px' }}>
                    {t('Ask for a reply')}
                  </button>
                </form>
              ) : null}
              {view.sug ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
                  {(view.qs || []).map((q, i) => (
                    <button
                      key={i}
                      type="button"
                      className="pill"
                      style={{ fontSize: '14.500px', minHeight: '44px', padding: '7px 14px' }}
                      onClick={q.go}
                    >
                      {q.q}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
            <div style={{ flex: 'none', padding: '12px 14px 14px', borderTop: '1px solid #C5D5EF' }}>
              {view.typing ? (
                <form onSubmit={view.ask} style={{ display: 'flex', gap: '8px' }}>
                  <input
                    aria-label="Type your question"
                    name="ask"
                    autoComplete="off"
                    placeholder={view.hP}
                    value={view.cq}
                    onChange={view.sCq}
                    style={{ minWidth: '0' }}
                  />
                  <button
                    type="button"
                    className="btn line nib"
                    aria-label="Record a voice message"
                    onClick={view.rGo}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="9" y="3" width="6" height="11" rx="3" />
                      <path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3" />
                    </svg>
                  </button>
                  <button type="submit" className="btn red nib" aria-label="Send">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 12L20 4L14 20L11 13Z" />
                    </svg>
                  </button>
                </form>
              ) : null}
              {view.recd ? (
                <div className="rcd">
                  <button
                    type="button"
                    className="btn line nib"
                    aria-label="Delete recording"
                    onClick={view.rNo}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13" />
                    </svg>
                  </button>
                  <div className="rcb" role="status" aria-label="Recording">
                    <i className="rdt" />
                    <b>{view.rT}</b>
                    <span className="vmb" aria-hidden="true">
                      {(view.rW || []).map((b, i) => (
                        <i key={i} style={css(`height:${b.h}`)} />
                      ))}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn red nib"
                    aria-label="Send voice message"
                    onClick={view.rYes}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 12L20 4L14 20L11 13Z" />
                    </svg>
                  </button>
                </div>
              ) : null}
              {view.rN ? (
                <p className="note" role="status" style={{ marginTop: '8px', fontSize: '13.500px' }}>
                  {view.rN}
                </p>
              ) : null}
              <div
                style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}
              >
                <a className="go" href={link('/book')} style={{ fontSize: '14.500px' }}>
                  {t('Book a meeting')}
                </a>
                {view.hLk ? (
                  <button type="button" className="go" style={{ fontSize: '14.500px' }} onClick={view.hGo}>
                    {t('Talk to a person')}
                  </button>
                ) : null}
                {view.hCt ? (
                  <a className="go" href={link('/contact')} style={{ fontSize: '14.500px' }}>
                    {t('Talk to a person')}
                  </a>
                ) : null}
              </div>
            </div>
          </section>
        ) : null}
      </div>
    );
  }
}
