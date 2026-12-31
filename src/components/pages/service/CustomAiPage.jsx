'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { calm } from '@/lib/client/motion';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const Q = [
  [
    'Can I carry over vacation days?',
    'Yes. Up to five unused days move into the next year if your manager agrees by December 15.',
    'PTO policy, section 4.2, effective January 2026',
  ],
  [
    'Who approves a refund over $500?',
    'The regional manager approves it. The request needs the original receipt number.',
    'Refund procedure, step 3, updated March 2026',
  ],
  [
    'Can we ship on public holidays?',
    'Two current documents disagree, so I have sent this question to the operations lead instead of guessing.',
    'Shipping guide and holiday notice, conflict found',
  ],
];
const CP = [
  ['Generative AI', 'Draft, summarize and rewrite with your rules.'],
  ['Chatbots and assistants', 'Answer customers and staff in plain language.'],
  ['Knowledge assistants', 'Search approved documents and show the source.'],
  ['Document processing', 'Read forms, invoices and contracts.'],
  ['Predictive analytics', 'Spot patterns and plan ahead.'],
  ['Computer vision', 'Review photos and video for quality and safety.'],
  ['Language processing', 'Sort, tag and route written requests.'],
  ['Machine learning', 'Models trained for your specific task.'],
];

export default class CustomAiPage extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { x: 50, cp: 0, ...{ q: 0, c: 999 } };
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
  ask(q) {
    clearInterval(this.ti);
    if (calm()) return this.setState({ q, c: 999 });
    this.setState({ q, c: 0 });
    this.ti = setInterval(
      () =>
        this.setState((o) => {
          if (o.c > 220) clearInterval(this.ti);
          return { c: o.c + 3 };
        }),
      24,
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
      qs: Q.map((q, i) => ({ n: q[0], cls: 'pill' + (i === state.q ? ' on' : ''), go: () => this.ask(i) })),
      ans: Q[state.q][1].slice(0, state.c),
      srcL: state.q === 2 ? 'Sent to a person.' : 'Source.',
      src: Q[state.q][2],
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
                      {t('Custom AI Solutions')}
                    </p>
                    <h1 className="h1" style={{ marginTop: '12px' }}>
                      {t('AI built around your business')}
                    </h1>
                  </div>
                  <div>
                    <p className="lead">
                      {t(
                        'Transform your business information, processes and ideas into intelligent applications designed around your unique requirements.',
                      )}
                    </p>
                    <div className="row" style={{ marginTop: '22px' }}>
                      <a className="btn red" href={link('/book')}>
                        {t('Request a Personalized Demo')}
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
                        src={img('/assets/svc-custom.webp')}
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
                        <span>{t('Answer found, source shown')}</span>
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
                        <span>{t('Fields read automatically')}</span>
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
                        <span>{t('One approved document')}</span>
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
                        <span>{t('Forecast with its assumptions')}</span>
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
                        src={img('/assets/svc-custom.webp')}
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
                        {t('“Where is that policy?”')}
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
                        {t('Forms typed by hand')}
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
                        {t('Three versions of one file')}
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
                        {t('Answers by guesswork')}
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
                    {t('Information is scattered across folders, emails and systems.')}
                  </li>
                  <li
                    className="rv"
                    style={{
                      font: '600 clamp(21px,1.9vw,27px)/1.4 Manrope,sans-serif',
                      padding: '20px 0',
                      borderBottom: '1px solid #C5D5EF',
                    }}
                  >
                    {t('Staff spend hours searching, retyping and reviewing documents.')}
                  </li>
                  <li
                    className="rv"
                    style={{
                      font: '600 clamp(21px,1.9vw,27px)/1.4 Manrope,sans-serif',
                      padding: '20px 0',
                      borderBottom: '1px solid #C5D5EF',
                    }}
                  >
                    {t('Standard software does not fit the way you work.')}
                  </li>
                </ul>
              </div>
            </section>
            <section className="sec">
              <div className="w">
                <div className="two" style={{ alignItems: 'end' }}>
                  <h2 className="h2">{t('What we can do for you')}</h2>
                  <p className="lead" style={{ maxWidth: '480px' }}>
                    {t('Every cell is something we can build around your data. Combine only what you need.')}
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
                    <polygon
                      points="372,91 372,209 270,268 168,209 168,91 270,32"
                      fill="#DCE8FC"
                      stroke="#C5D5EF"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <polygon
                      points="592,91 592,209 490,268 388,209 388,91 490,32"
                      fill="#fff"
                      stroke="#C5D5EF"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <polygon
                      points="812,91 812,209 710,268 608,209 608,91 710,32"
                      fill="#DCE8FC"
                      stroke="#C5D5EF"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <polygon
                      points="1032,91 1032,209 930,268 828,209 828,91 930,32"
                      fill="#fff"
                      stroke="#C5D5EF"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <polygon
                      points="482,281 482,399 380,458 278,399 278,281 380,222"
                      fill="#DCE8FC"
                      stroke="#C5D5EF"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <polygon
                      points="702,281 702,399 600,458 498,399 498,281 600,222"
                      fill="#fff"
                      stroke="#C5D5EF"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <polygon
                      points="922,281 922,399 820,458 718,399 718,281 820,222"
                      fill="#DCE8FC"
                      stroke="#C5D5EF"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <polygon
                      points="1142,281 1142,399 1040,458 938,399 938,281 1040,222"
                      fill="#fff"
                      stroke="#C5D5EF"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <polygon points="262,281 262,399 160,458 58,399 58,281 160,222" fill="#102B54" />
                    <text
                      x="160"
                      y="336"
                      fontFamily="Manrope,sans-serif"
                      fontSize="24"
                      fontWeight="800"
                      fill="#fff"
                      textAnchor="middle"
                    >
                      {t('Your')}
                    </text>
                    <text
                      x="160"
                      y="366"
                      fontFamily="Manrope,sans-serif"
                      fontSize="24"
                      fontWeight="800"
                      fill="#fff"
                      textAnchor="middle"
                    >
                      {t('data')}
                    </text>
                  </svg>
                  <button
                    type="button"
                    className={view.p0}
                    onClick={view.q_0}
                    onMouseEnter={view.q_0}
                    aria-pressed={view.r_0}
                    style={{ position: 'absolute', left: '22.50%', top: '26.79%' }}
                  >
                    {t('Generative AI')}
                  </button>
                  <button
                    type="button"
                    className={view.p1}
                    onClick={view.q_1}
                    onMouseEnter={view.q_1}
                    aria-pressed={view.r_1}
                    style={{ position: 'absolute', left: '40.83%', top: '26.79%' }}
                  >
                    {t('Chatbots and assistants')}
                  </button>
                  <button
                    type="button"
                    className={view.p2}
                    onClick={view.q_2}
                    onMouseEnter={view.q_2}
                    aria-pressed={view.r_2}
                    style={{ position: 'absolute', left: '59.17%', top: '26.79%' }}
                  >
                    {t('Knowledge assistants')}
                  </button>
                  <button
                    type="button"
                    className={view.p3}
                    onClick={view.q_3}
                    onMouseEnter={view.q_3}
                    aria-pressed={view.r_3}
                    style={{ position: 'absolute', left: '77.50%', top: '26.79%' }}
                  >
                    {t('Document processing')}
                  </button>
                  <button
                    type="button"
                    className={view.p4}
                    onClick={view.q_4}
                    onMouseEnter={view.q_4}
                    aria-pressed={view.r_4}
                    style={{ position: 'absolute', left: '31.67%', top: '60.71%' }}
                  >
                    {t('Predictive analytics')}
                  </button>
                  <button
                    type="button"
                    className={view.p5}
                    onClick={view.q_5}
                    onMouseEnter={view.q_5}
                    aria-pressed={view.r_5}
                    style={{ position: 'absolute', left: '50.00%', top: '60.71%' }}
                  >
                    {t('Computer vision')}
                  </button>
                  <button
                    type="button"
                    className={view.p6}
                    onClick={view.q_6}
                    onMouseEnter={view.q_6}
                    aria-pressed={view.r_6}
                    style={{ position: 'absolute', left: '68.33%', top: '60.71%' }}
                  >
                    {t('Language processing')}
                  </button>
                  <button
                    type="button"
                    className={view.p7}
                    onClick={view.q_7}
                    onMouseEnter={view.q_7}
                    aria-pressed={view.r_7}
                    style={{ position: 'absolute', left: '86.67%', top: '60.71%' }}
                  >
                    {t('Machine learning')}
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
                        <h3 className="h3">{t('Generative AI')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Draft, summarize and rewrite with your rules.')}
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
                        <h3 className="h3">{t('Chatbots and assistants')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Answer customers and staff in plain language.')}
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
                        <h3 className="h3">{t('Knowledge assistants')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Search approved documents and show the source.')}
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
                        <h3 className="h3">{t('Document processing')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Read forms, invoices and contracts.')}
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
                        <h3 className="h3">{t('Predictive analytics')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Spot patterns and plan ahead.')}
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
                        <h3 className="h3">{t('Computer vision')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Review photos and video for quality and safety.')}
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
                        <h3 className="h3">{t('Language processing')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Sort, tag and route written requests.')}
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
                        <h3 className="h3">{t('Machine learning')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Models trained for your specific task.')}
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
                  <h2 className="h2">{t('Ask the company handbook')}</h2>
                  <p className="lead" style={{ marginTop: '14px', maxWidth: '460px' }}>
                    {t('Choose a question. The answer always shows where it came from.')}
                  </p>
                  <p className="note" style={{ marginTop: '20px', maxWidth: '460px' }}>
                    {t(
                      'The examples presented illustrate potential AI applications. Actual capabilities, costs and outcomes depend on your needs, data, systems and agreed scope.',
                    )}
                  </p>
                </div>
                <div>
                  <div style={{ display: 'grid', gap: '10px' }}>
                    {(view.qs || []).map((q, i) => (
                      <button key={i} type="button" className={q.cls} onClick={q.go}>
                        {t(q.n)}
                      </button>
                    ))}
                  </div>
                  <div className="card" style={{ padding: '24px', marginTop: '20px' }} aria-live="polite">
                    <p style={{ font: '600 21px/1.45 Manrope,sans-serif', minHeight: '92px' }}>
                      {t(view.ans)}
                    </p>
                    <p style={{ marginTop: '14px', paddingTop: '14px', borderTop: '1px solid #C5D5EF' }}>
                      <b>{t(view.srcL)}</b> {t(view.src)}
                    </p>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec">
              <div className="w">
                <div className="two" style={{ alignItems: 'end' }}>
                  <h2 className="h2">{t('Where it helps first')}</h2>
                  <p className="lead" style={{ maxWidth: '460px' }}>
                    {t('We test with your own examples before anyone relies on the result.')}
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
                      <h3 className="h3">{t('Policy assistant')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t(
                          'Staff ask in plain words. The answer comes with the document and section it was taken from.',
                        )}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Document reader')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t(
                          'Forms, invoices and contracts become clean data. Anything uncertain is highlighted for a person.',
                        )}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Demand forecast')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t(
                          'Past sales become next month’s estimate, with the assumptions written beside it.',
                        )}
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
                      src={img('/assets/ai-layers.webp')}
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
                      {t('The documents or data to be used')}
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
                      {t('Rules on who may see what')}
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
                      {t('Someone who knows a good answer from a bad one')}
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
                      {t('Correct answers on a test set you agree')}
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
                      {t('Time to find information')}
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
                      {t('How often a person has to correct it')}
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
                      {t('Understand')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Identify requirements, challenges and expected outcomes.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('2')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Design')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Select technology, data sources and security controls.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('3')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Develop')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Build the application or a working prototype.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('4')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Validate')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Test accuracy, reliability, privacy and usability.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('5')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Deploy')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Integrate with your approved business systems.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('6')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Optimize')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Train, document, monitor and improve.')}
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
                      {t('A tailored AI application')}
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
                      {t('System integrations')}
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
                      {t('Data protection controls')}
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
                      {t('Testing results')}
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
                      {t('Technical documentation')}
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
                      {t('User training and support options')}
                    </li>
                  </ul>
                </div>
                <div className="card" style={{ padding: 'clamp(26px,3vw,40px)' }}>
                  <h2 className="h3" style={{ fontSize: '28px' }}>
                    {t('Pricing and engagement')}
                  </h2>
                  <p className="lead" style={{ margin: '14px 0 22px' }}>
                    {t(
                      'Custom quote. Cost depends on complexity, data, integrations and usage. Setup, licensing, cloud and support are listed separately.',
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
                      {t('Can AI work with our existing software?')}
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
                        'Yes, depending on the available integration capabilities. We assess your applications, databases and business systems to see how AI can be added with minimal disruption.',
                      )}
                    </p>
                  </details>
                  <details className="fq">
                    <summary>
                      {t('Can you develop customized AI solutions for our business?')}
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
                        'Yes. We develop solutions tailored to your business processes, industry requirements, existing technology and operational objectives.',
                      )}
                    </p>
                  </details>
                  <details className="fq">
                    <summary>
                      {t('How much does it cost to implement AI?')}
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
                        'Pricing depends on complexity, integrations, usage, infrastructure and ongoing support. We work with you to find an approach that fits your needs and budget.',
                      )}
                    </p>
                  </details>
                  <details className="fq">
                    <summary>
                      {t('How does NAIR.AI protect our business data?')}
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
                        'We design solutions with appropriate safeguards, including access controls, data protection measures, monitoring and human oversight, based on how sensitive your information is.',
                      )}
                    </p>
                  </details>
                </div>
              </div>
            </section>
            <section style={{ paddingBottom: '40px' }}>
              <div className="w">
                <a
                  href={link('/services/agents')}
                  className="zoom"
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '220px',
                    borderRadius: '28px',
                    overflow: 'hidden',
                  }}
                >
                  <img className="fit" src={img('/assets/svc-agents.webp')} alt="" />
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
                      {t('AI Agents & Automation')}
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
          <SiteFooter page="Custom AI Solutions" />
        </div>
      </div>
    );
  }
}
