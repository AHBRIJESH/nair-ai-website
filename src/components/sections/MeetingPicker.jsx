'use client';

import React from 'react';
import storage from '@/lib/client/storage';
import { submit } from '@/lib/client/api';
import { visitId } from '@/lib/client/visit';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const nyOff = (d) => {
  const p = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
  })
    .formatToParts(d)
    .reduce((a, x) => ((a[x.type] = +x.value), a), {});
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - Math.floor(d / 6e4) * 6e4;
};
const week = () => {
  const o = [],
    d = new Date();
  d.setHours(12, 0, 0, 0);
  while (o.length < 5) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() % 6) o.push(new Date(d));
  }
  return o;
};
const at = (d, slot) => {
  const u = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 9, slot * 30);
  return new Date(u - nyOff(new Date(u)));
};

export default class MeetingPicker extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = {
      ready: false,
      taken: [],
      step: 0,
      d: 1,
      slot: 4,
      f: null,
      busy: false,
      name: '',
      email: '',
      er: '',
    };
  }
  sub(ev) {
    ev.preventDefault();
    const state = this.state,
      er = !state.name.trim()
        ? 'Please enter your name.'
        : !/^\S+@\S+\.\S+$/.test(state.email)
          ? 'Please enter a valid email address.'
          : '';
    if (er) return this.setState({ er });
    if (!navigator.onLine)
      return this.setState({
        er: 'You are offline. Your details are kept, so try again when you are connected.',
      });
    this.setState({ er: '', busy: true });
    const K = ev.target.elements.kind,
      D_ = week()[state.d];
    storage.set('booking', {
      iso: at(D_, state.slot).toISOString(),
      name: state.name.trim(),
      kind: K ? K.value : '',
    });
    const T_ = ev.target.elements.task;
    submit('/api/bookings', {
      name: state.name.trim(),
      email: state.email.trim(),
      kind: K ? K.value : '',
      task: T_ ? T_.value : '',
      start: +at(D_, state.slot),
      page: location.pathname,
      visit: visitId(),
    })
      .then(() => this.setState({ busy: false, step: 2 }))
      .catch((e) => {
        this.setState({ busy: false, er: e.message });
        if (e.status === 409) this.load();
      });
  }
  componentDidMount() {
    this.setState({ ready: true });
    this.load();
  }
  load() {
    fetch('/api/bookings')
      .then((r) => r.json())
      .then((d) => this.setState({ taken: d.taken || [] }))
      .catch(() => {});
  }
  pos(ev) {
    const r = this.svg.getBoundingClientRect(),
      k = Math.min(1, Math.max(0, (((ev.clientX - r.left) / r.width) * 440 - 20) / 400));
    this.setState({ f: k * 16, slot: Math.round(k * 16) });
  }
  key(ev) {
    const m = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, Home: -99, End: 99 }[ev.key];
    if (!m) return;
    ev.preventDefault();
    this.setState((o) => ({ f: null, slot: Math.min(16, Math.max(0, o.slot + m)) }));
  }
  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      svg: (el) => {
        this.svg = el;
      },
      dn: (e) => {
        this.on = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch (_) {}
        this.pos(e);
      },
      mvp: (e) => {
        if (this.on) this.pos(e);
      },
      up: () => {
        if (this.on) {
          this.on = false;
          update({ f: null });
        }
      },
      key: (e) => this.key(e),
      busy: state.busy,
      lbl: state.busy ? 'Confirming' : 'Confirm meeting',
      ...(() => {
        const W = week(),
          d = W[state.d],
          t = at(d, state.slot),
          k = (state.f == null ? state.slot : state.f) / 16,
          x = 20 + 400 * k,
          y = (1 - k) * (1 - k) * 160 + 2 * k * (1 - k) * -70 + k * k * 160,
          w = Math.max(0, k - 0.45) / 0.55,
          F = (z, o) =>
            new Intl.DateTimeFormat('en-US', {
              hour: 'numeric',
              minute: '2-digit',
              timeZone: z,
              ...o,
            }).format(t),
          L = Intl.DateTimeFormat().resolvedOptions().timeZone,
          ny = F('America/New_York');
        const taken = state.taken.some((x) => Math.abs(x - t) < 18e5);
        return {
          taken,
          free: taken
            ? 'This time is already booked. Please choose another one.'
            : 'Our team confirms every meeting by email.',
          pick: state.step === 0,
          form: state.step === 1,
          ok: state.step === 2,
          month: d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
          days: W.map((q, i) => ({
            w: q.toLocaleDateString('en-US', { weekday: 'short' }),
            n: q.getDate(),
            on: i === state.d,
            cls: 'pill' + (i === state.d ? ' on' : ''),
            go: () => update({ d: i }),
          })),
          sky:
            'linear-gradient(180deg,' +
            (k < 0.3 ? '#DCEBFF' : 'color-mix(in srgb,#FFC98F ' + Math.round(w * 80) + '%,#D3E6FF)') +
            ',#F8FBFF 78%)',
          arc: k + ' 1',
          sun: 'translate(' + x + ' ' + y + ')',
          tNY: ny,
          tYou: L === 'America/New_York' ? 'New York time' : F(L, { weekday: 'short' }) + ' where you are',
          slot: state.slot,
          next: () => update({ step: 1 }),
          back: () => update({ step: 0 }),
          again: () => update({ step: 0 }),
          when:
            d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) +
            ' at ' +
            ny +
            ', New York time',
          name: state.name,
          sName: (e) => update({ name: e.target.value }),
          email: state.email,
          sEmail: (e) => update({ email: e.target.value }),
          er: state.er,
          done: (e) => this.sub(e),
          first: state.name.trim().split(' ')[0],
        };
      })(),
    };
  }

  render() {
    /* Days and times depend on the visitor's own clock, so they are drawn in the browser. */ if (
      !this.state.ready
    )
      return <div aria-busy="true" style={{ minHeight: '520px' }} />;
    const view = this.values();
    const { t, link } = contentFor(this.context);
    return (
      <div className="pg card" style={{ padding: 'clamp(22px,3vw,34px)', minHeight: '0' }}>
        {view.pick ? (
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '12px',
                flexWrap: 'wrap',
                alignItems: 'baseline',
              }}
            >
              <h2 className="h3" style={{ fontSize: '26px' }}>
                {t('Choose a time')}
              </h2>
              <span className="note">
                {t(view.month)}
                {t(', New York time')}
              </span>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(5,minmax(0,1fr))',
                gap: '8px',
                marginTop: '18px',
              }}
            >
              {(view.days || []).map((d, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={d.go}
                  aria-pressed={d.on}
                  className={d.cls}
                  style={{
                    flexDirection: 'column',
                    justifyContent: 'center',
                    padding: '10px 2px',
                    fontSize: '13px',
                  }}
                >
                  <span>{t(d.w)}</span>
                  <b style={{ font: '700 22px/1.2 Manrope,sans-serif' }}>{t(d.n)}</b>
                </button>
              ))}
            </div>
            <div className="sunarc" style={{ position: 'relative', marginTop: '16px' }}>
              <svg
                ref={view.svg}
                onPointerDown={view.dn}
                onPointerMove={view.mvp}
                onPointerUp={view.up}
                onPointerCancel={view.up}
                width="100%"
                viewBox="0 0 440 206"
                style={css(
                  `display:block;border-radius:18px;background:${view.sky};transition:background .3s`,
                )}
              >
                <path d="M20 160Q220 -70 420 160" fill="none" stroke="#fff" strokeWidth="10" opacity=".7" />
                <path
                  d="M20 160Q220 -70 420 160"
                  fill="none"
                  stroke="#9FB3D3"
                  strokeWidth="2.5"
                  strokeDasharray="2 7"
                  strokeLinecap="round"
                />
                <path
                  d="M20 160Q220 -70 420 160"
                  fill="none"
                  stroke="#E30613"
                  strokeWidth="3"
                  pathLength="1"
                  strokeDasharray={view.arc}
                />
                <text
                  x="220"
                  y="124"
                  textAnchor="middle"
                  fontFamily="Manrope,sans-serif"
                  fontWeight="800"
                  fontSize="31"
                  fill="#06142E"
                >
                  {t(view.tNY)}
                </text>
                <text
                  x="220"
                  y="145"
                  textAnchor="middle"
                  fontFamily="Inter,sans-serif"
                  fontSize="13"
                  fill="#3B4A66"
                >
                  {t(view.tYou)}
                </text>
                <path d="M0 160H440V206H0Z" fill="#fff" />
                <path d="M0 160H440" stroke="#102B54" strokeWidth="1.5" />
                <svg x="56" y="104" width="64" height="55.500" viewBox="1040 190 430 373">
                  <image href="/assets/city-day.webp" width="2600" height="860" />
                </svg>
                <svg x="322" y="92" width="62" height="67.500" viewBox="1990 60 460 501">
                  <image href="/assets/city-day.webp" width="2600" height="860" />
                </svg>
                <text
                  x="20"
                  y="182"
                  textAnchor="middle"
                  fontFamily="Inter,sans-serif"
                  fontSize="12.5"
                  fill="#3B4A66"
                >
                  {t('9')}
                </text>
                <text
                  x="70"
                  y="182"
                  textAnchor="middle"
                  fontFamily="Inter,sans-serif"
                  fontSize="12.5"
                  fill="#3B4A66"
                >
                  {t('10')}
                </text>
                <text
                  x="120"
                  y="182"
                  textAnchor="middle"
                  fontFamily="Inter,sans-serif"
                  fontSize="12.5"
                  fill="#3B4A66"
                >
                  {t('11')}
                </text>
                <text
                  x="170"
                  y="182"
                  textAnchor="middle"
                  fontFamily="Inter,sans-serif"
                  fontSize="12.5"
                  fill="#3B4A66"
                >
                  {t('12')}
                </text>
                <text
                  x="220"
                  y="182"
                  textAnchor="middle"
                  fontFamily="Inter,sans-serif"
                  fontSize="12.5"
                  fill="#3B4A66"
                >
                  {t('1')}
                </text>
                <text
                  x="270"
                  y="182"
                  textAnchor="middle"
                  fontFamily="Inter,sans-serif"
                  fontSize="12.5"
                  fill="#3B4A66"
                >
                  {t('2')}
                </text>
                <text
                  x="320"
                  y="182"
                  textAnchor="middle"
                  fontFamily="Inter,sans-serif"
                  fontSize="12.5"
                  fill="#3B4A66"
                >
                  {t('3')}
                </text>
                <text
                  x="370"
                  y="182"
                  textAnchor="middle"
                  fontFamily="Inter,sans-serif"
                  fontSize="12.5"
                  fill="#3B4A66"
                >
                  {t('4')}
                </text>
                <text
                  x="420"
                  y="182"
                  textAnchor="middle"
                  fontFamily="Inter,sans-serif"
                  fontSize="12.5"
                  fill="#3B4A66"
                >
                  {t('5')}
                </text>
                <g
                  className="s"
                  transform={view.sun}
                  role="slider"
                  tabIndex="0"
                  aria-label="Meeting time. Drag the sun or use the arrow keys"
                  aria-valuemin="0"
                  aria-valuemax="16"
                  aria-valuenow={view.slot}
                  aria-valuetext={view.tNY}
                  onKeyDown={view.key}
                >
                  <circle className="halo" r="27" fill="#E30613" opacity=".22" />
                  <circle className="ring" r="33" fill="transparent" stroke="transparent" strokeWidth="3" />
                  <g fill="#E30613">
                    <path d="M-3.6 -18L3.6 -18L0 -29Z" transform="rotate(0)" />
                    <path d="M-3.6 -18L3.6 -18L0 -29Z" transform="rotate(45)" />
                    <path d="M-3.6 -18L3.6 -18L0 -29Z" transform="rotate(90)" />
                    <path d="M-3.6 -18L3.6 -18L0 -29Z" transform="rotate(135)" />
                    <path d="M-3.6 -18L3.6 -18L0 -29Z" transform="rotate(180)" />
                    <path d="M-3.6 -18L3.6 -18L0 -29Z" transform="rotate(225)" />
                    <path d="M-3.6 -18L3.6 -18L0 -29Z" transform="rotate(270)" />
                    <path d="M-3.6 -18L3.6 -18L0 -29Z" transform="rotate(315)" />
                  </g>
                  <circle r="14" fill="#E30613" />
                </g>
              </svg>
              <p style={{ textAlign: 'center', font: '600 15px/1.4 Inter,sans-serif', marginTop: '10px' }}>
                {t('Drag the sun, or tap the arc, to set your time')}
              </p>
            </div>
            <button
              type="button"
              className="btn red"
              style={{ width: '100%', marginTop: '18px' }}
              disabled={view.taken}
              onClick={view.next}
            >
              <span>
                {t('Continue with') + ' '}
                {t(view.tNY)}
              </span>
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
                <path d="M4 12h16M14 6l6 6-6 6" />
              </svg>
            </button>
            <p className="note" style={{ marginTop: '12px' }}>
              {t(view.free)}
            </p>
          </div>
        ) : null}
        {view.form ? (
          <form className="fade" onSubmit={view.done} noValidate style={{ display: 'grid', gap: '14px' }}>
            <h2 className="h3" style={{ fontSize: '26px' }}>
              {t(view.when)}
            </h2>
            <label className="f">
              {t('Full name')}
              <input name="name" autoComplete="name" value={view.name} onChange={view.sName} />
            </label>
            <label className="f">
              {t('Business email')}
              <input
                name="email"
                type="email"
                autoComplete="email"
                value={view.email}
                onChange={view.sEmail}
              />
            </label>
            <label className="f">
              {t('Meeting type')}
              <select name="kind">
                <option>{t('Free AI readiness assessment, 30 minutes')}</option>
                <option>{t('Personalized demo, 45 minutes')}</option>
              </select>
            </label>
            <label className="f">
              {t('One task you would like to improve')}
              <textarea name="task" style={{ minHeight: '84px' }} />
            </label>
            {view.er ? (
              <p className="err" role="alert">
                {t(view.er)}
              </p>
            ) : null}
            <div className="row">
              <button type="submit" className="btn red" disabled={view.busy}>
                {view.busy ? <span className="spin" /> : null}
                {t(view.lbl)}
              </button>
              <button type="button" className="btn line" onClick={view.back}>
                {t('Change time')}
              </button>
            </div>
            <p className="note">{t('Please keep confidential details out of your notes.')}</p>
          </form>
        ) : null}
        {view.ok ? (
          <div className="fade" role="status">
            <h2 className="h2">
              {t('See you then,') + ' '}
              {t(view.first)}
              {'.'}
            </h2>
            <p className="lead" style={{ marginTop: '14px' }}>
              {t(view.when)}
            </p>
            <p style={{ marginTop: '14px', color: '#3B4A66' }}>
              {t('Your request is with our team. You will receive the confirmation by email.')}
            </p>
            <div className="row" style={{ marginTop: '20px' }}>
              <a className="btn red" href={link('/meeting-confirmed')}>
                {t('Open my ticket')}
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
                  <path d="M4 12h16M14 6l6 6-6 6" />
                </svg>
              </a>
              <button type="button" className="btn line" onClick={view.again}>
                {t('Pick another time')}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    );
  }
}
