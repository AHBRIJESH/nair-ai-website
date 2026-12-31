'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { calm } from '@/lib/client/motion';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const F = [
  [
    'Product brochure',
    'Allowed',
    'Public information. No private details were found.',
    'allowed automatically, 10:02',
    'a',
  ],
  [
    'Client contract',
    'Masked, then allowed',
    'Two names and one account number are hidden before AI reads the file.',
    '3 items masked, 10:04',
    'm',
  ],
  [
    'Payroll sheet',
    'Blocked',
    'AI tools have no access to payroll. The request went to the HR reviewer.',
    'blocked and sent to a reviewer, 10:05',
    'b',
  ],
  [
    'Patient note',
    'Waiting for a person',
    'Health details need approval from a named reviewer first.',
    'approval requested, 10:07',
    'm',
  ],
];
const CP = [
  ['Risk management', 'Identify and rank AI risks.'],
  ['Policies and procedures', 'Clear rules staff can follow.'],
  ['Privacy controls', 'Protect confidential information.'],
  ['Guardrails and access', 'Decide what each tool can see.'],
  ['Monitoring', 'Watch models and agents over time.'],
  ['Transparency', 'Explain how an answer was reached.'],
  ['Bias mitigation', 'Test for unfair results.'],
  ['Audit trails', 'Know who approved what, and when.'],
  ['Vendor risk assessment', 'Review third-party AI before you buy.'],
];

export default class GovernancePage extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { x: 50, cp: 0, ...{ f: 1 } };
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
  componentWillUnmount() {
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
      fs: F.map((f, i) => ({
        n: f[0],
        cls: 'pill' + (i === state.f ? ' on' : ''),
        go: () => update({ f: i }),
      })),
      st: F[state.f][1],
      sd: F[state.f][2],
      sl: F[state.f][3],
      sc: F[state.f][4] === 'b' ? '#C40511' : F[state.f][4] === 'a' ? '#1D4FD0' : '#102B54',
      sf: F[state.f][4] === 'b' ? '#FDE9EA' : '#EFF5FF',
      sp:
        F[state.f][4] === 'b'
          ? 'M23 28L43 48M43 28L23 48'
          : F[state.f][4] === 'a'
            ? 'M20 38L30 48L47 28'
            : 'M22 32H44M22 44H36',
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
                      {t('AI Governance & Security')}
                    </p>
                    <h1 className="h1" style={{ marginTop: '12px' }}>
                      {t('Innovate with AI. Stay in control.')}
                    </h1>
                  </div>
                  <div>
                    <p className="lead">
                      {t(
                        'Adopt artificial intelligence with clear policies, appropriate safeguards and human accountability to protect your business, information and reputation.',
                      )}
                    </p>
                    <div className="row" style={{ marginTop: '22px' }}>
                      <a className="btn red" href={link('/book')}>
                        {t('Request an AI Governance Assessment')}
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
                        src={img('/assets/svc-governance.webp')}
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
                        <span>{t('Private details masked first')}</span>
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
                        <span>{t('Three approved tools')}</span>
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
                        <span>{t('Every approval logged')}</span>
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
                        <span>{t('Payroll blocked for AI')}</span>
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
                        src={img('/assets/svc-governance.webp')}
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
                        {t('Client file pasted in a chatbot')}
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
                        {t('No approved tool list')}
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
                        {t('No record of decisions')}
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
                        {t('Anyone can see payroll')}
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
                    {t('Employees may share sensitive data with tools nobody approved.')}
                  </li>
                  <li
                    className="rv"
                    style={{
                      font: '600 clamp(21px,1.9vw,27px)/1.4 Manrope,sans-serif',
                      padding: '20px 0',
                      borderBottom: '1px solid #C5D5EF',
                    }}
                  >
                    {t('AI outputs can be wrong, with no one named to check them.')}
                  </li>
                  <li
                    className="rv"
                    style={{
                      font: '600 clamp(21px,1.9vw,27px)/1.4 Manrope,sans-serif',
                      padding: '20px 0',
                      borderBottom: '1px solid #C5D5EF',
                    }}
                  >
                    {t('Leaders have limited visibility of how AI is being used.')}
                  </li>
                </ul>
              </div>
            </section>
            <section className="sec">
              <div className="w">
                <div className="two" style={{ alignItems: 'end' }}>
                  <h2 className="h2">{t('What we can do for you')}</h2>
                  <p className="lead" style={{ maxWidth: '480px' }}>
                    {t('Protection works in layers. Your data sits in the middle.')}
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
                    <path
                      d="M600 10L1070 142V296C1070 450 835 522 600 560C365 522 130 450 130 296V142Z"
                      fill="#E3EDFD"
                      stroke="#C5D5EF"
                      strokeWidth="2.500"
                    />
                    <path
                      d="M600 80L910 167V293C910 408 755 461 600 490C445 461 290 408 290 293V167Z"
                      fill="#F2F7FF"
                      stroke="#C5D5EF"
                      strokeWidth="2.500"
                    />
                    <path
                      d="M600 158L750 200V288C750 358 675 390 600 408C525 390 450 358 450 288V200Z"
                      fill="#fff"
                      stroke="#C5D5EF"
                      strokeWidth="2.500"
                    />
                    <text
                      x="600"
                      y="270"
                      fontFamily="Manrope,sans-serif"
                      fontSize="22"
                      fontWeight="800"
                      fill="#102B54"
                      textAnchor="middle"
                    >
                      {t('Your data')}
                    </text>
                    <text
                      x="600"
                      y="298"
                      fontFamily="Inter,sans-serif"
                      fontSize="15"
                      fontWeight="500"
                      fill="#3B4A66"
                      textAnchor="middle"
                    >
                      {t('at the center')}
                    </text>
                  </svg>
                  <button
                    type="button"
                    className={view.p0}
                    onClick={view.q_0}
                    onMouseEnter={view.q_0}
                    aria-pressed={view.r_0}
                    style={{ position: 'absolute', left: '50.00%', top: '8.57%' }}
                  >
                    {t('Risk management')}
                  </button>
                  <button
                    type="button"
                    className={view.p1}
                    onClick={view.q_1}
                    onMouseEnter={view.q_1}
                    aria-pressed={view.r_1}
                    style={{ position: 'absolute', left: '24.17%', top: '30.36%' }}
                  >
                    {t('Policies and procedures')}
                  </button>
                  <button
                    type="button"
                    className={view.p2}
                    onClick={view.q_2}
                    onMouseEnter={view.q_2}
                    aria-pressed={view.r_2}
                    style={{ position: 'absolute', left: '75.83%', top: '30.36%' }}
                  >
                    {t('Privacy controls')}
                  </button>
                  <button
                    type="button"
                    className={view.p3}
                    onClick={view.q_3}
                    onMouseEnter={view.q_3}
                    aria-pressed={view.r_3}
                    style={{ position: 'absolute', left: '15.83%', top: '55.36%' }}
                  >
                    {t('Guardrails and access')}
                  </button>
                  <button
                    type="button"
                    className={view.p4}
                    onClick={view.q_4}
                    onMouseEnter={view.q_4}
                    aria-pressed={view.r_4}
                    style={{ position: 'absolute', left: '84.17%', top: '55.36%' }}
                  >
                    {t('Monitoring')}
                  </button>
                  <button
                    type="button"
                    className={view.p5}
                    onClick={view.q_5}
                    onMouseEnter={view.q_5}
                    aria-pressed={view.r_5}
                    style={{ position: 'absolute', left: '50.00%', top: '21.79%' }}
                  >
                    {t('Transparency')}
                  </button>
                  <button
                    type="button"
                    className={view.p6}
                    onClick={view.q_6}
                    onMouseEnter={view.q_6}
                    aria-pressed={view.r_6}
                    style={{ position: 'absolute', left: '32.08%', top: '44.64%' }}
                  >
                    {t('Bias mitigation')}
                  </button>
                  <button
                    type="button"
                    className={view.p7}
                    onClick={view.q_7}
                    onMouseEnter={view.q_7}
                    aria-pressed={view.r_7}
                    style={{ position: 'absolute', left: '67.92%', top: '44.64%' }}
                  >
                    {t('Audit trails')}
                  </button>
                  <button
                    type="button"
                    className={view.p8}
                    onClick={view.q_8}
                    onMouseEnter={view.q_8}
                    aria-pressed={view.r_8}
                    style={{ position: 'absolute', left: '50.00%', top: '78.57%' }}
                  >
                    {t('Vendor risk assessment')}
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
                        <h3 className="h3">{t('Risk management')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Identify and rank AI risks.')}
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
                        <h3 className="h3">{t('Policies and procedures')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Clear rules staff can follow.')}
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
                        <h3 className="h3">{t('Privacy controls')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Protect confidential information.')}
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
                        <h3 className="h3">{t('Guardrails and access')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Decide what each tool can see.')}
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
                        <h3 className="h3">{t('Monitoring')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Watch models and agents over time.')}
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
                        <h3 className="h3">{t('Transparency')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Explain how an answer was reached.')}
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
                        <h3 className="h3">{t('Bias mitigation')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Test for unfair results.')}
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
                        <h3 className="h3">{t('Audit trails')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Know who approved what, and when.')}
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
                        <h3 className="h3">{t('Vendor risk assessment')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Review third-party AI before you buy.')}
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
                  <h2 className="h2">{t('Try to send a file to AI')}</h2>
                  <p className="lead" style={{ marginTop: '14px', maxWidth: '460px' }}>
                    {t('Choose a file and see what the guardrails do with it.')}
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
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
                      gap: '10px',
                    }}
                  >
                    {(view.fs || []).map((f, i) => (
                      <button key={i} type="button" className={f.cls} onClick={f.go}>
                        {t(f.n)}
                      </button>
                    ))}
                  </div>
                  <div className="card" style={{ padding: '24px', marginTop: '20px' }} aria-live="polite">
                    <div style={{ display: 'flex', gap: '18px', alignItems: 'center' }}>
                      <svg
                        width="66"
                        height="76"
                        viewBox="0 0 66 76"
                        aria-hidden="true"
                        style={{ flex: 'none' }}
                      >
                        <path
                          d="M33 3L62 13V36C62 54 50 67 33 73C16 67 4 54 4 36V13Z"
                          fill={view.sf}
                          stroke={view.sc}
                          strokeWidth="3"
                        />
                        <path
                          d={view.sp}
                          fill="none"
                          stroke={view.sc}
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <div>
                        <b style={css(`font:800 26px/1.2 Manrope,sans-serif;color:${view.sc}`)}>
                          {t(view.st)}
                        </b>
                        <p style={{ color: '#3B4A66', marginTop: '4px' }}>{t(view.sd)}</p>
                      </div>
                    </div>
                    <p
                      className="note"
                      style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid #C5D5EF' }}
                    >
                      {t('Recorded:') + ' '}
                      {t(view.sl)}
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
                    {t('Good governance speeds people up, because nobody has to guess what is allowed.')}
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
                      <h3 className="h3">{t('A clear tool list')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Staff know which AI tools are approved, for what, and how to ask for another.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Private details protected')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t(
                          'Names, account numbers and health details are masked before a request leaves your systems.',
                        )}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('A record of decisions')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Who approved an AI result, and when, can be found in seconds.')}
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
                      src={img('/assets/ai-blocks.webp')}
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
                      {t('A list of AI tools already in use')}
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
                      {t('Your current privacy and security policies')}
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
                      {t('A legal or compliance contact')}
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
                      {t('Unapproved tools still in use')}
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
                      {t('Requests blocked or masked')}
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
                      {t('Sensitive results with a named reviewer')}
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
                      {t('Review')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Identify existing AI tools, data sources and usage.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('2')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Assess')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Evaluate privacy, security, operational and compliance risks.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('3')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Establish')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Define policies, responsibilities and approvals.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('4')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Implement')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Configure guardrails, access and data protection.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('5')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Educate')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Train employees on responsible use.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('6')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Monitor')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Review activity and improve controls.')}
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
                      {t('AI governance framework')}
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
                      {t('AI usage policies')}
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
                      {t('Risk assessment')}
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
                      {t('Recommended security controls')}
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
                      {t('Human oversight procedures')}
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
                      {t('Employee awareness materials')}
                    </li>
                  </ul>
                </div>
                <div className="card" style={{ padding: 'clamp(26px,3vw,40px)' }}>
                  <h2 className="h3" style={{ fontSize: '28px' }}>
                    {t('Pricing and engagement')}
                  </h2>
                  <p className="lead" style={{ margin: '14px 0 22px' }}>
                    {t(
                      'Priced after a scope and risk review. We do not offer blanket compliance guarantees; your legal and compliance teams stay involved.',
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
                  <details className="fq">
                    <summary>
                      {t('Will our business data be used to train public AI models?')}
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
                        'Data usage depends on the technology provider, deployment model, configuration and contract terms. We review these with you and recommend solutions that match your privacy requirements.',
                      )}
                    </p>
                  </details>
                  <details className="fq">
                    <summary>
                      {t('What is AI governance, and why is it important?')}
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
                        'It is the set of policies, responsibilities and safeguards that guide how an organization uses AI. It helps manage risk, protect information and improve accountability.',
                      )}
                    </p>
                  </details>
                  <details className="fq">
                    <summary>
                      {t('Can we control what information AI can access?')}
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
                        'Yes. Solutions can be configured with role-based permissions, approved data sources, access restrictions and approval workflows.',
                      )}
                    </p>
                  </details>
                </div>
              </div>
            </section>
            <section style={{ paddingBottom: '40px' }}>
              <div className="w">
                <a
                  href={link('/services/training')}
                  className="zoom"
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '220px',
                    borderRadius: '28px',
                    overflow: 'hidden',
                  }}
                >
                  <img className="fit" src={img('/assets/svc-training.webp')} alt="" />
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
                      {t('AI Training & Adoption')}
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
          <SiteFooter page="AI Governance & Security" />
        </div>
      </div>
    );
  }
}
