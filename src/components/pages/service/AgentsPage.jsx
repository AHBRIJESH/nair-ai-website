'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { calm } from '@/lib/client/motion';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const N = [
  [
    '9:40',
    'Customer',
    'A customer leaves a message',
    '“Could someone send a quote for twelve office chairs?”',
  ],
  [
    '9:41',
    'AI agent',
    'The agent understands the request',
    'It notes the product, the quantity and how to reach the customer.',
  ],
  [
    '9:41',
    'Records',
    'A new lead is created',
    'Contact details are saved once, in the system you already use.',
  ],
  [
    '9:42',
    'Calendar',
    'A call back is proposed',
    'Tuesday at 10:00 is free, so it is held for the sales team.',
  ],
  [
    '8:30',
    'Your team',
    'Maria approves the reply',
    'Nothing was sent overnight. Maria edits one line and sends it.',
  ],
];
const CP = [
  ['AI agents', 'Work alone or alongside your staff.'],
  ['24/7 virtual assistants', 'Greet, answer and capture requests.'],
  ['Customer service automation', 'Route and resolve common questions.'],
  ['Lead qualification', 'Ask the right questions, then follow up.'],
  ['Scheduling and reminders', 'Fill the calendar without the phone calls.'],
  ['Invoice and order processing', 'Match, check and flag differences.'],
  ['CRM and ERP integration', 'Connect the tools you already use.'],
  ['Multi-agent coordination', 'Several agents, one tracked workflow.'],
];

export default class AgentsPage extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { x: 50, cp: 0, ...{ k: 0, on: false } };
  }
  componentDidMount() {
    if (calm()) return;
    const t0 = performance.now(),
      f = (n) => {
        const t = (n - t0) / 1000;
        if (this.held || t > 5) return;
        this.setState({ x: 50 + 38 * Math.sin(t * 1.256 * 1) * Math.min(1, 5 - t) });
        this.raf = requestAnimationFrame(f);
      };
    this.raf = requestAnimationFrame(f);
  }
  play() {
    clearInterval(this.ti);
    this.setState({ k: 0, on: true });
    this.ti = setInterval(
      () =>
        this.setState((o) => {
          if (o.k >= 3) clearInterval(this.ti);
          return { k: Math.min(4, o.k + 1), on: o.k < 3 };
        }),
      1700,
    );
  }
  componentWillUnmount() {
    clearInterval(this.ti);
    cancelAnimationFrame(this.raf);
  }
  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      x: state.x,
      cut: 100 - state.x + '%',
      at: state.x + '%',
      hold: () => {
        this.held = true;
      },
      mv: (ev) => {
        this.held = true;
        update({ x: +ev.target.value });
      },
      ...Object.fromEntries(
        CP.flatMap((c, k) => [
          ['p' + k, 'node' + (k === state.cp ? ' on' : '')],
          ['q_' + k, () => update({ cp: k })],
          ['r_' + k, k === state.cp],
        ]),
      ),
      cT: CP[state.cp][0],
      cD: CP[state.cp][1],
      nd: N.map((n, i) => ({
        t: n[0],
        n: n[1],
        bg: i <= state.k ? (i === 4 ? '#E30613' : '#102B54') : '#fff',
        c: i <= state.k ? '#fff' : '#06142E',
        b: i <= state.k ? (i === 4 ? '#E30613' : '#102B54') : '#C5D5EF',
      })),
      pw: state.k * 25 + '%',
      lt: N[state.k][2],
      ld: N[state.k][3],
      pl: state.on ? 'Playing' : state.k === 4 ? 'Play again' : 'Play the evening',
      play: () => this.play(),
    };
  }

  render() {
    const view = this.values();
    const { t, img, link } = contentFor(this.context);
    return (
      <div className="pg z2">
        <div>
          <SiteHeader active="Services" />
        </div>
        <main>
          <PageSections>
            <section className="top">
              <div className="w">
                <div className="two" style={{ alignItems: 'end' }}>
                  <div>
                    <p style={{ font: '600 20px/1.4 Manrope,sans-serif', color: '#C40511' }}>
                      {t('AI Agents & Automation')}
                    </p>
                    <h1 className="h1" style={{ marginTop: '12px' }}>
                      {t('Automate routine work. Empower your people.')}
                    </h1>
                  </div>
                  <div>
                    <p className="lead">
                      {t(
                        'Let intelligent AI agents handle repetitive tasks, coordinate workflows and support your business around the clock while your team focuses on higher-value work.',
                      )}
                    </p>
                    <div className="row" style={{ marginTop: '22px' }}>
                      <a className="btn red" href={link('/book')}>
                        {t('Explore Automation Opportunities')}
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
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: '44px' }}>
                  <div
                    style={{
                      position: 'relative',
                      height: 'clamp(430px,48vw,620px)',
                      borderRadius: '32px',
                      overflow: 'hidden',
                      touchAction: 'pan-y',
                      userSelect: 'none',
                    }}
                  >
                    <div style={{ position: 'absolute', inset: '0' }}>
                      <img
                        className="fit"
                        src={img('/assets/svc-agents.webp')}
                        alt="The same office scene, shown calm and organized"
                      />
                      <span
                        style={{
                          position: 'absolute',
                          left: '8%',
                          top: '18%',
                          width: 'clamp(120px,32%,220px)',
                          background: '#fff',
                          padding: '14px 14px',
                          borderRadius: '14px',
                          boxShadow: '0 18px 30px -16px rgba(6,20,46,.55)',
                          font: '600 clamp(14px,1.25vw,18px)/1.35 Manrope,sans-serif',
                          display: 'flex',
                          gap: '8px',
                          color: '#06142E',
                        }}
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#1D4FD0"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={{ flex: 'none', marginTop: '3px' }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7" />
                        </svg>
                        <span>{t('Enquiry logged at 9:40 PM')}</span>
                      </span>
                      <span
                        style={{
                          position: 'absolute',
                          left: '54%',
                          top: '18%',
                          width: 'clamp(120px,32%,220px)',
                          background: '#fff',
                          padding: '14px 14px',
                          borderRadius: '14px',
                          boxShadow: '0 18px 30px -16px rgba(6,20,46,.55)',
                          font: '600 clamp(14px,1.25vw,18px)/1.35 Manrope,sans-serif',
                          display: 'flex',
                          gap: '8px',
                          color: '#06142E',
                        }}
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#1D4FD0"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={{ flex: 'none', marginTop: '3px' }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7" />
                        </svg>
                        <span>{t('Reminder set for Tuesday')}</span>
                      </span>
                      <span
                        style={{
                          position: 'absolute',
                          left: '8%',
                          top: '60%',
                          width: 'clamp(120px,32%,220px)',
                          background: '#fff',
                          padding: '14px 14px',
                          borderRadius: '14px',
                          boxShadow: '0 18px 30px -16px rgba(6,20,46,.55)',
                          font: '600 clamp(14px,1.25vw,18px)/1.35 Manrope,sans-serif',
                          display: 'flex',
                          gap: '8px',
                          color: '#06142E',
                        }}
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#1D4FD0"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={{ flex: 'none', marginTop: '3px' }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7" />
                        </svg>
                        <span>{t('Record updated once')}</span>
                      </span>
                      <span
                        style={{
                          position: 'absolute',
                          left: '54%',
                          top: '60%',
                          width: 'clamp(120px,32%,220px)',
                          background: '#fff',
                          padding: '14px 14px',
                          borderRadius: '14px',
                          boxShadow: '0 18px 30px -16px rgba(6,20,46,.55)',
                          font: '600 clamp(14px,1.25vw,18px)/1.35 Manrope,sans-serif',
                          display: 'flex',
                          gap: '8px',
                          color: '#06142E',
                        }}
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#1D4FD0"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={{ flex: 'none', marginTop: '3px' }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7" />
                        </svg>
                        <span>{t('Draft ready for Maria')}</span>
                      </span>
                      <b
                        style={{
                          position: 'absolute',
                          right: '22px',
                          bottom: '20px',
                          background: '#1D4FD0',
                          color: '#fff',
                          borderRadius: '10px',
                          padding: '8px 16px',
                          font: '700 16px/1.3 Manrope,sans-serif',
                        }}
                      >
                        {t('After')}
                      </b>
                    </div>
                    <div style={css(`position:absolute;inset:0;clip-path:inset(0 ${view.cut} 0 0)`)}>
                      <div style={{ position: 'absolute', inset: '0', background: '#777' }} />
                      <img
                        className="fit"
                        src={img('/assets/svc-agents.webp')}
                        alt=""
                        style={{
                          position: 'absolute',
                          inset: '0',
                          filter: 'grayscale(1) contrast(.85) brightness(.72)',
                        }}
                      />
                      <span
                        style={{
                          position: 'absolute',
                          left: '8%',
                          top: '16%',
                          width: 'clamp(120px,32%,220px)',
                          background: '#FFF8E1',
                          color: '#3A2E05',
                          padding: '16px 16px 20px',
                          transform: 'rotate(-7deg)',
                          boxShadow: '0 14px 22px -12px rgba(0,0,0,.5)',
                          font: '600 clamp(14px,1.25vw,18px)/1.35 Manrope,sans-serif',
                        }}
                      >
                        {t('Voicemail at 9:40 PM')}
                      </span>
                      <span
                        style={{
                          position: 'absolute',
                          left: '52%',
                          top: '10%',
                          width: 'clamp(120px,32%,220px)',
                          background: '#FFF8E1',
                          color: '#3A2E05',
                          padding: '16px 16px 20px',
                          transform: 'rotate(5deg)',
                          boxShadow: '0 14px 22px -12px rgba(0,0,0,.5)',
                          font: '600 clamp(14px,1.25vw,18px)/1.35 Manrope,sans-serif',
                        }}
                      >
                        {t('Follow-up forgotten')}
                      </span>
                      <span
                        style={{
                          position: 'absolute',
                          left: '18%',
                          top: '56%',
                          width: 'clamp(120px,32%,220px)',
                          background: '#FFF8E1',
                          color: '#3A2E05',
                          padding: '16px 16px 20px',
                          transform: 'rotate(-3deg)',
                          boxShadow: '0 14px 22px -12px rgba(0,0,0,.5)',
                          font: '600 clamp(14px,1.25vw,18px)/1.35 Manrope,sans-serif',
                        }}
                      >
                        {t('Copy, paste, repeat')}
                      </span>
                      <span
                        style={{
                          position: 'absolute',
                          left: '58%',
                          top: '60%',
                          width: 'clamp(120px,32%,220px)',
                          background: '#FFF8E1',
                          color: '#3A2E05',
                          padding: '16px 16px 20px',
                          transform: 'rotate(8deg)',
                          boxShadow: '0 14px 22px -12px rgba(0,0,0,.5)',
                          font: '600 clamp(14px,1.25vw,18px)/1.35 Manrope,sans-serif',
                        }}
                      >
                        {t('Who is replying?')}
                      </span>
                      <b
                        style={{
                          position: 'absolute',
                          left: '22px',
                          bottom: '20px',
                          background: '#fff',
                          color: '#06142E',
                          borderRadius: '10px',
                          padding: '8px 16px',
                          font: '700 16px/1.3 Manrope,sans-serif',
                        }}
                      >
                        {t('Before')}
                      </b>
                    </div>
                    <div
                      aria-hidden="true"
                      style={css(
                        `position:absolute;top:0;bottom:0;left:${view.at};width:4px;margin-left:-2px;background:#fff;box-shadow:0 0 24px rgba(6,20,46,.5);pointer-events:none`,
                      )}
                    >
                      <span
                        style={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          width: '64px',
                          height: '64px',
                          margin: '-32px',
                          borderRadius: '50%',
                          background: '#E30613',
                          border: '4px solid #fff',
                          display: 'grid',
                          placeItems: 'center',
                        }}
                      >
                        <svg
                          width="30"
                          height="18"
                          viewBox="0 0 30 18"
                          fill="none"
                          stroke="#fff"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M9 2L2 9l7 7M21 2l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="0.5"
                      value={view.x}
                      onInput={view.mv}
                      onChange={view.mv}
                      onPointerDown={view.hold}
                      aria-label="Drag to compare before and after"
                      style={{
                        position: 'absolute',
                        inset: '0',
                        width: '100%',
                        height: '100%',
                        opacity: '0',
                        cursor: 'ew-resize',
                      }}
                    />
                  </div>
                </div>
                <p className="note" style={{ marginTop: '14px' }}>
                  {t(
                    'Drag the line to compare a day before and after. Illustrative scene with stock photography.',
                  )}
                </p>
              </div>
            </section>
            <section className="sec pearl">
              <div className="w two">
                <h2 className="h2">{t('Does this sound familiar?')}</h2>
                <ul>
                  <li
                    className="rv"
                    style={{
                      font: '600 clamp(21px,1.9vw,27px)/1.4 Manrope,sans-serif',
                      padding: '20px 0',
                      borderBottom: '1px solid #C5D5EF',
                    }}
                  >
                    {t('Customer enquiries are missed outside working hours.')}
                  </li>
                  <li
                    className="rv"
                    style={{
                      font: '600 clamp(21px,1.9vw,27px)/1.4 Manrope,sans-serif',
                      padding: '20px 0',
                      borderBottom: '1px solid #C5D5EF',
                    }}
                  >
                    {t('Follow-ups are late because someone has to remember them.')}
                  </li>
                  <li
                    className="rv"
                    style={{
                      font: '600 clamp(21px,1.9vw,27px)/1.4 Manrope,sans-serif',
                      padding: '20px 0',
                      borderBottom: '1px solid #C5D5EF',
                    }}
                  >
                    {t('Staff copy the same details between disconnected systems.')}
                  </li>
                </ul>
              </div>
            </section>
            <section className="sec">
              <div className="w">
                <div className="two" style={{ alignItems: 'end' }}>
                  <h2 className="h2">{t('What we can do for you')}</h2>
                  <p className="lead" style={{ maxWidth: '480px' }}>
                    {t('Agents move around your team, never the other way round.')}
                  </p>
                </div>
                <div
                  className="hide-m"
                  style={{ position: 'relative', marginTop: '34px', aspectRatio: '1200/560' }}
                >
                  <svg
                    viewBox="0 0 1200 560"
                    width="100%"
                    height="100%"
                    aria-hidden="true"
                    style={{ position: 'absolute', inset: '0' }}
                  >
                    <ellipse
                      cx="600"
                      cy="280"
                      rx="270"
                      ry="120"
                      fill="none"
                      stroke="#C5D5EF"
                      strokeWidth="2.500"
                      strokeDasharray="4 9"
                    />
                    <ellipse
                      cx="600"
                      cy="280"
                      rx="470"
                      ry="225"
                      fill="none"
                      stroke="#C5D5EF"
                      strokeWidth="2.500"
                      strokeDasharray="4 9"
                    />
                    <circle cx="600" cy="280" r="78" fill="#102B54" />
                    <text
                      x="600"
                      y="276"
                      fontFamily="Manrope,sans-serif"
                      fontSize="22"
                      fontWeight="800"
                      fill="#fff"
                      textAnchor="middle"
                    >
                      {t('Your')}
                    </text>
                    <text
                      x="600"
                      y="304"
                      fontFamily="Manrope,sans-serif"
                      fontSize="22"
                      fontWeight="800"
                      fill="#fff"
                      textAnchor="middle"
                    >
                      {t('team')}
                    </text>
                    <circle r="9" fill="#E30613">
                      <animateMotion
                        dur="14s"
                        repeatCount="indefinite"
                        path="M330 280a270 120 0 1 1 540 0a270 120 0 1 1 -540 0"
                      />
                    </circle>
                    <circle r="9" fill="#E30613">
                      <animateMotion
                        dur="22s"
                        repeatCount="indefinite"
                        path="M130 280a470 225 0 1 1 940 0a470 225 0 1 1 -940 0"
                      />
                    </circle>
                  </svg>
                  <button
                    type="button"
                    className={view.p0}
                    onClick={view.q_0}
                    onMouseEnter={view.q_0}
                    aria-pressed={view.r_0}
                    style={{ position: 'absolute', left: '50.00%', top: '28.57%' }}
                  >
                    {t('AI agents')}
                  </button>
                  <button
                    type="button"
                    className={view.p1}
                    onClick={view.q_1}
                    onMouseEnter={view.q_1}
                    aria-pressed={view.r_1}
                    style={{ position: 'absolute', left: '72.50%', top: '50.00%' }}
                  >
                    {t('24/7 virtual assistants')}
                  </button>
                  <button
                    type="button"
                    className={view.p2}
                    onClick={view.q_2}
                    onMouseEnter={view.q_2}
                    aria-pressed={view.r_2}
                    style={{ position: 'absolute', left: '50.00%', top: '71.43%' }}
                  >
                    {t('Customer service automation')}
                  </button>
                  <button
                    type="button"
                    className={view.p3}
                    onClick={view.q_3}
                    onMouseEnter={view.q_3}
                    aria-pressed={view.r_3}
                    style={{ position: 'absolute', left: '27.50%', top: '50.00%' }}
                  >
                    {t('Lead qualification')}
                  </button>
                  <button
                    type="button"
                    className={view.p4}
                    onClick={view.q_4}
                    onMouseEnter={view.q_4}
                    aria-pressed={view.r_4}
                    style={{ position: 'absolute', left: '22.33%', top: '21.61%' }}
                  >
                    {t('Scheduling and reminders')}
                  </button>
                  <button
                    type="button"
                    className={view.p5}
                    onClick={view.q_5}
                    onMouseEnter={view.q_5}
                    aria-pressed={view.r_5}
                    style={{ position: 'absolute', left: '77.67%', top: '21.61%' }}
                  >
                    {t('Invoice and order processing')}
                  </button>
                  <button
                    type="button"
                    className={view.p6}
                    onClick={view.q_6}
                    onMouseEnter={view.q_6}
                    aria-pressed={view.r_6}
                    style={{ position: 'absolute', left: '77.67%', top: '78.39%' }}
                  >
                    {t('CRM and ERP integration')}
                  </button>
                  <button
                    type="button"
                    className={view.p7}
                    onClick={view.q_7}
                    onMouseEnter={view.q_7}
                    aria-pressed={view.r_7}
                    style={{ position: 'absolute', left: '22.33%', top: '78.39%' }}
                  >
                    {t('Multi-agent coordination')}
                  </button>
                </div>
                <div
                  className="hide-m"
                  aria-live="polite"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.300fr)',
                    gap: '40px',
                    alignItems: 'center',
                    marginTop: '26px',
                    borderTop: '3px solid #102B54',
                    paddingTop: '22px',
                  }}
                >
                  <h3 className="h2" style={{ fontSize: '36px' }}>
                    {t(view.cT)}
                  </h3>
                  <p className="lead" style={{ fontSize: '21px' }}>
                    {t(view.cD)}
                  </p>
                </div>
                <div className="show-m">
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,270px),1fr))',
                      gap: '0 40px',
                      marginTop: '30px',
                    }}
                  >
                    <div
                      className="rv"
                      style={{
                        display: 'flex',
                        gap: '12px',
                        padding: '20px 0',
                        borderTop: '2px solid #102B54',
                      }}
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      <div>
                        <h3 className="h3">{t('AI agents')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Work alone or alongside your staff.')}
                        </p>
                      </div>
                    </div>
                    <div
                      className="rv"
                      style={{
                        display: 'flex',
                        gap: '12px',
                        padding: '20px 0',
                        borderTop: '2px solid #102B54',
                      }}
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      <div>
                        <h3 className="h3">{t('24/7 virtual assistants')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Greet, answer and capture requests.')}
                        </p>
                      </div>
                    </div>
                    <div
                      className="rv"
                      style={{
                        display: 'flex',
                        gap: '12px',
                        padding: '20px 0',
                        borderTop: '2px solid #102B54',
                      }}
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      <div>
                        <h3 className="h3">{t('Customer service automation')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Route and resolve common questions.')}
                        </p>
                      </div>
                    </div>
                    <div
                      className="rv"
                      style={{
                        display: 'flex',
                        gap: '12px',
                        padding: '20px 0',
                        borderTop: '2px solid #102B54',
                      }}
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      <div>
                        <h3 className="h3">{t('Lead qualification')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Ask the right questions, then follow up.')}
                        </p>
                      </div>
                    </div>
                    <div
                      className="rv"
                      style={{
                        display: 'flex',
                        gap: '12px',
                        padding: '20px 0',
                        borderTop: '2px solid #102B54',
                      }}
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      <div>
                        <h3 className="h3">{t('Scheduling and reminders')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Fill the calendar without the phone calls.')}
                        </p>
                      </div>
                    </div>
                    <div
                      className="rv"
                      style={{
                        display: 'flex',
                        gap: '12px',
                        padding: '20px 0',
                        borderTop: '2px solid #102B54',
                      }}
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      <div>
                        <h3 className="h3">{t('Invoice and order processing')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Match, check and flag differences.')}
                        </p>
                      </div>
                    </div>
                    <div
                      className="rv"
                      style={{
                        display: 'flex',
                        gap: '12px',
                        padding: '20px 0',
                        borderTop: '2px solid #102B54',
                      }}
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      <div>
                        <h3 className="h3">{t('CRM and ERP integration')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Connect the tools you already use.')}
                        </p>
                      </div>
                    </div>
                    <div
                      className="rv"
                      style={{
                        display: 'flex',
                        gap: '12px',
                        padding: '20px 0',
                        borderTop: '2px solid #102B54',
                      }}
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      <div>
                        <h3 className="h3">{t('Multi-agent coordination')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Several agents, one tracked workflow.')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec pearl">
              <div className="w two">
                <div>
                  <h2 className="h2">{t('Follow one enquiry after hours')}</h2>
                  <p className="lead" style={{ marginTop: '14px', maxWidth: '460px' }}>
                    {t('Press play and watch a message travel from a customer to your team.')}
                  </p>
                  <p className="note" style={{ marginTop: '20px', maxWidth: '460px' }}>
                    {t(
                      'The examples presented illustrate potential AI applications. Actual capabilities, costs and outcomes depend on your needs, data, systems and agreed scope.',
                    )}
                  </p>
                </div>
                <div>
                  <div
                    style={{
                      position: 'relative',
                      display: 'grid',
                      gridTemplateColumns: 'repeat(5,minmax(0,1fr))',
                      gap: '6px',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '10%',
                        right: '10%',
                        top: '27px',
                        height: '4px',
                        borderRadius: '4px',
                        background: '#C5D5EF',
                      }}
                    >
                      <span
                        style={css(
                          `display:block;height:4px;border-radius:4px;background:#E30613;width:${view.pw};transition:width .8s`,
                        )}
                      />
                    </span>
                    {(view.nd || []).map((n, i) => (
                      <div
                        key={i}
                        style={{
                          position: 'relative',
                          textAlign: 'center',
                          font: '600 14px/1.3 Inter,sans-serif',
                        }}
                      >
                        <span
                          style={css(
                            `display:grid;place-items:center;width:58px;height:58px;margin:0 auto 10px;border-radius:50%;background:${n.bg};color:${n.c};border:3px solid ${n.b};font:700 14px/1 Manrope,sans-serif;transition:all .4s`,
                          )}
                        >
                          {t(n.t)}
                        </span>
                        {t(n.n)}
                      </div>
                    ))}
                  </div>
                  <div
                    className="card"
                    style={{ padding: '22px', marginTop: '26px', minHeight: '112px' }}
                    aria-live="polite"
                  >
                    <b style={{ font: '700 20px/1.35 Manrope,sans-serif' }}>{t(view.lt)}</b>
                    <p style={{ color: '#3B4A66', marginTop: '6px' }}>{t(view.ld)}</p>
                  </div>
                  <button type="button" className="btn red" style={{ marginTop: '18px' }} onClick={view.play}>
                    {t(view.pl)}
                  </button>
                </div>
              </div>
            </section>
            <section className="sec">
              <div className="w">
                <div className="two" style={{ alignItems: 'end' }}>
                  <h2 className="h2">{t('Where it helps first')}</h2>
                  <p className="lead" style={{ maxWidth: '460px' }}>
                    {t('Every agent has a limit. It prepares, reminds and records. Your people decide.')}
                  </p>
                </div>
                <div style={{ marginTop: '40px' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))',
                      gap: '30px 40px',
                    }}
                  >
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('After-hours enquiries')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t(
                          'Messages are logged, sorted and answered in draft, ready for approval in the morning.',
                        )}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Appointments')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t(
                          'The agent offers free times, sends reminders and moves bookings when plans change.',
                        )}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Orders and invoices')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Quantities and prices are matched. Only the differences reach your desk.')}
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="zoom"
                  style={{
                    position: 'relative',
                    height: 'clamp(240px,28vw,380px)',
                    borderRadius: '30px',
                    marginTop: '46px',
                  }}
                >
                  <div className="par" style={{ height: '100%' }}>
                    <img
                      className="fit"
                      src={img('/assets/ai-network.webp')}
                      alt="Artist’s illustration of artificial intelligence"
                    />
                  </div>
                </div>
              </div>
            </section>
            <section className="sec pearl">
              <div className="w two" style={{ alignItems: 'start' }}>
                <div>
                  <h2 className="h2">{t('What we need from you')}</h2>
                  <ul style={{ marginTop: '20px', display: 'grid', gap: '12px' }}>
                    <li style={{ display: 'flex', gap: '12px', fontSize: '18px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('The steps your team follows today')}
                    </li>
                    <li style={{ display: 'flex', gap: '12px', fontSize: '18px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Access to the systems involved')}
                    </li>
                    <li style={{ display: 'flex', gap: '12px', fontSize: '18px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('A clear list of actions that need approval')}
                    </li>
                  </ul>
                </div>
                <div>
                  <h2 className="h2">{t('How you will know it works')}</h2>
                  <ul style={{ marginTop: '20px', display: 'grid', gap: '12px' }}>
                    <li style={{ display: 'flex', gap: '12px', fontSize: '18px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Response time to a new enquiry')}
                    </li>
                    <li style={{ display: 'flex', gap: '12px', fontSize: '18px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Follow-ups missed each week')}
                    </li>
                    <li style={{ display: 'flex', gap: '12px', fontSize: '18px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Tasks finished without correction')}
                    </li>
                  </ul>
                </div>
              </div>
            </section>
            <section className="sec">
              <div className="w">
                <h2 className="h2">{t('How it works')}</h2>
                <svg
                  className="hide-s"
                  width="100%"
                  height="120"
                  viewBox="0 0 1200 120"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  style={{ marginTop: '20px', display: 'block' }}
                >
                  <path
                    d="M4 60Q100 10 200 60Q300 110 400 60Q500 10 600 60Q700 110 800 60Q900 10 1000 60Q1100 110 1200 60"
                    fill="none"
                    stroke="#C5D5EF"
                    strokeWidth="3"
                  />
                  <path
                    className="draw"
                    pathLength="1"
                    d="M4 60Q100 10 200 60Q300 110 400 60Q500 10 600 60Q700 110 800 60Q900 10 1000 60Q1100 110 1200 60"
                    fill="none"
                    stroke="#E30613"
                    strokeWidth="4"
                  />
                </svg>
                <ol
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,170px),1fr))',
                    gap: '26px',
                    marginTop: '10px',
                  }}
                >
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('1')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Identify')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Find repetitive tasks and bottlenecks.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('2')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Map')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Document workflows, rules and approvals.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('3')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Configure')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Build agents and workflows for your needs.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('4')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Integrate')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Connect approved systems, calendars and databases.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('5')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Deploy')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Test and activate with safeguards.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('6')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Monitor')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Track performance and manage exceptions.')}
                    </p>
                  </li>
                </ol>
              </div>
            </section>
            <section className="sec pearl">
              <div className="w two" style={{ alignItems: 'start' }}>
                <div>
                  <h2 className="h2">{t('What you receive')}</h2>
                  <ul style={{ marginTop: '22px', display: 'grid', gap: '14px' }}>
                    <li style={{ display: 'flex', gap: '12px', fontWeight: '500', fontSize: '19px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Configured AI agents')}
                    </li>
                    <li style={{ display: 'flex', gap: '12px', fontWeight: '500', fontSize: '19px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Automated workflows')}
                    </li>
                    <li style={{ display: 'flex', gap: '12px', fontWeight: '500', fontSize: '19px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Application integrations')}
                    </li>
                    <li style={{ display: 'flex', gap: '12px', fontWeight: '500', fontSize: '19px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Task routing and notifications')}
                    </li>
                    <li style={{ display: 'flex', gap: '12px', fontWeight: '500', fontSize: '19px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Approval steps')}
                    </li>
                    <li style={{ display: 'flex', gap: '12px', fontWeight: '500', fontSize: '19px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Activity and performance reports')}
                    </li>
                  </ul>
                </div>
                <div className="card" style={{ padding: 'clamp(26px,3vw,40px)' }}>
                  <h2 className="h3" style={{ fontSize: '28px' }}>
                    {t('Pricing and engagement')}
                  </h2>
                  <p className="lead" style={{ margin: '14px 0 22px' }}>
                    {t(
                      'Flexible pricing based on the number of agents, workflow complexity, integrations, volume and support.',
                    )}
                  </p>
                  <a className="btn line" href={link('/contact')}>
                    {t('Talk about your project')}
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
                </div>
              </div>
            </section>
            <section className="sec">
              <div className="w two" style={{ alignItems: 'start' }}>
                <div>
                  <h2 className="h2">{t('Good questions to ask first')}</h2>
                  <div style={{ marginTop: '14px' }}>
                    <a className="go" href={link('/faq')}>
                      {t('See all questions')}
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
                  </div>
                </div>
                <div>
                  <details className="fq" open>
                    <summary>
                      {t('What business tasks can AI automate?')}
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14M12 5v14" />
                      </svg>
                    </summary>
                    <p className="lead">
                      {t(
                        'Customer enquiries, appointment scheduling, document processing, invoice reconciliation, email follow-ups, reporting and forecasting, knowledge searches, and employee onboarding, among others.',
                      )}
                    </p>
                  </details>
                  <details className="fq">
                    <summary>
                      {t('What is an AI agent?')}
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14M12 5v14" />
                      </svg>
                    </summary>
                    <p className="lead">
                      {t(
                        'A software assistant that can perform a series of tasks toward a defined objective. It can receive an enquiry, retrieve information, prepare a response, update a system and request employee approval when needed.',
                      )}
                    </p>
                  </details>
                  <details className="fq">
                    <summary>
                      {t('What is the difference between an AI chatbot and an AI agent?')}
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14M12 5v14" />
                      </svg>
                    </summary>
                    <p className="lead">
                      {t(
                        'A chatbot mainly handles conversations and answers questions. An agent can also perform authorized actions, work with business applications and complete multistep workflows.',
                      )}
                    </p>
                  </details>
                  <details className="fq">
                    <summary>
                      {t('Can AI operate outside regular business hours?')}
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14M12 5v14" />
                      </svg>
                    </summary>
                    <p className="lead">
                      {t(
                        'Yes. AI assistants and automated workflows can run around the clock, subject to system availability, monitoring and appropriate escalation procedures.',
                      )}
                    </p>
                  </details>
                </div>
              </div>
            </section>
            <section style={{ paddingBottom: '40px' }}>
              <div className="w">
                <a
                  href={link('/services/governance')}
                  className="zoom"
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '220px',
                    borderRadius: '28px',
                    overflow: 'hidden',
                  }}
                >
                  <img className="fit" src={img('/assets/svc-governance.webp')} alt="" />
                  <span
                    style={{
                      position: 'absolute',
                      inset: '0',
                      background: 'linear-gradient(90deg,rgba(255,255,255,.96) 30%,rgba(255,255,255,.1))',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      left: 'clamp(20px,4vw,48px)',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      maxWidth: '60%',
                    }}
                  >
                    <span className="note">{t('Next service')}</span>
                    <b
                      style={{
                        display: 'block',
                        font: '800 clamp(24px,3vw,40px)/1.15 Manrope,sans-serif',
                        letterSpacing: '-.02em',
                      }}
                    >
                      {t('AI Governance & Security')}
                    </b>
                  </span>
                </a>
              </div>
            </section>
            <section className="sec" style={{ paddingTop: '20px' }}>
              <div
                className="w"
                style={{
                  position: 'relative',
                  borderRadius: '36px',
                  overflow: 'hidden',
                  minHeight: '430px',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <div className="par" style={{ position: 'absolute', inset: '0' }}>
                  <img
                    className="fit"
                    src={img('/assets/book-midtown.webp')}
                    alt="Midtown Manhattan skyline on a clear day"
                  />
                </div>
                <div
                  style={{
                    position: 'absolute',
                    inset: '0',
                    background:
                      'linear-gradient(90deg,rgba(255,255,255,.97),rgba(255,255,255,.88) 55%,rgba(255,255,255,.1))',
                  }}
                />
                <div style={{ position: 'relative', padding: 'clamp(30px,5vw,64px)', maxWidth: '680px' }}>
                  <h2 className="h2">{t('Ready to make AI work for your business?')}</h2>
                  <p className="lead" style={{ margin: '18px 0 28px' }}>
                    {t(
                      'Take the first step toward smarter, more efficient operations with a complimentary AI readiness assessment.',
                    )}
                  </p>
                  <div className="row">
                    <a className="btn red" href={link('/book')}>
                      {t('Book a Free AI Assessment')}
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
                    <a className="btn line" href={link('/contact')}>
                      {t('Talk to an AI Expert')}
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </PageSections>
        </main>
        <div>
          <SiteFooter page="AI Agents & Automation" />
        </div>
      </div>
    );
  }
}
