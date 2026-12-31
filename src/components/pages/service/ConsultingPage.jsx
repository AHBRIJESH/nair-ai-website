'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { calm } from '@/lib/client/motion';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const G = ['Save staff time', 'Reduce mistakes', 'Start quickly'],
  T = [
    ['Invoice entry', 90, 80, 88],
    ['Customer replies', 84, 50, 70],
    ['Policy search', 60, 72, 92],
    ['Sales forecast', 38, 66, 30],
    ['Photo inspection', 52, 90, 24],
  ];
const CP = [
  ['AI readiness assessment', 'Check your data, systems and team before spending.'],
  ['Strategy and roadmap', 'A phased plan tied to business goals.'],
  ['Process analysis', 'Find where time is really going.'],
  ['Opportunity identification', 'Rank tasks by value and effort.'],
  ['Technology and vendor evaluation', 'Compare options on your terms.'],
  ['Cost, benefit and ROI analysis', 'See likely costs before you commit.'],
  ['Governance and risk assessment', 'Know the risks early.'],
  ['Adoption planning', 'Prepare people, not only software.'],
];

export default class ConsultingPage extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { x: 50, cp: 0, ...{ g: 0 } };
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
      gs: G.map((n, i) => ({ n, cls: 'pill' + (i === state.g ? ' on' : ''), go: () => update({ g: i }) })),
      rk: [...T]
        .sort((a, b) => b[state.g + 1] - a[state.g + 1])
        .map((t, i) => ({
          n: t[0],
          w: t[state.g + 1] + '%',
          c: i === 0 ? '#E30613' : '#2563EB',
          tag: i === 0 ? 'Start here' : i < 3 ? 'Next' : 'Later',
        })),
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
                      {t('AI Consulting & Strategy')}
                    </p>
                    <h1 className="h1" style={{ marginTop: '12px' }}>
                      {t('Discover where AI can make the biggest difference')}
                    </h1>
                  </div>
                  <div>
                    <p className="lead">
                      {t(
                        'Turn your business challenges into a practical AI strategy aligned with your goals, budget and operational priorities.',
                      )}
                    </p>
                    <div className="row" style={{ marginTop: '22px' }}>
                      <a className="btn red" href={link('/book')}>
                        {t('Book a Free AI Readiness Assessment')}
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
                        src={img('/assets/svc-strategy.webp')}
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
                        <span>{t('One ranked list of opportunities')}</span>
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
                        <span>{t('Budget range per project')}</span>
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
                        <span>{t('A named owner for each step')}</span>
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
                        <span>{t('Start with invoice entry')}</span>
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
                        src={img('/assets/svc-strategy.webp')}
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
                        {t('Ideas in ten inboxes')}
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
                        {t('No agreed budget')}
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
                        {t('Nobody owns the plan')}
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
                        {t('Which tool first?')}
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
                    {t('Many teams see the potential of AI but are not sure where to begin.')}
                  </li>
                  <li
                    className="rv"
                    style={{
                      font: '600 clamp(21px,1.9vw,27px)/1.4 Manrope,sans-serif',
                      padding: '20px 0',
                      borderBottom: '1px solid #C5D5EF',
                    }}
                  >
                    {t('It is hard to know which technology to adopt, or how much to invest.')}
                  </li>
                  <li
                    className="rv"
                    style={{
                      font: '600 clamp(21px,1.9vw,27px)/1.4 Manrope,sans-serif',
                      padding: '20px 0',
                      borderBottom: '1px solid #C5D5EF',
                    }}
                  >
                    {t('Returns are difficult to measure without a baseline.')}
                  </li>
                </ul>
              </div>
            </section>
            <section className="sec">
              <div className="w">
                <div className="two" style={{ alignItems: 'end' }}>
                  <h2 className="h2">{t('What we can do for you')}</h2>
                  <p className="lead" style={{ maxWidth: '480px' }}>
                    {t('Eight ways to look at one question: what is worth doing first?')}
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
                    <path d="M90 40V520H1160" fill="none" stroke="#102B54" strokeWidth="3" />
                    <rect x="96" y="46" width="520" height="232" rx="16" fill="#DCE8FC" />
                    <text
                      x="120"
                      y="84"
                      fontFamily="Manrope,sans-serif"
                      fontSize="22"
                      fontWeight="800"
                      fill="#2563EB"
                      textAnchor="start"
                    >
                      {t('Start here')}
                    </text>
                    <text
                      x="90"
                      y="552"
                      fontFamily="Inter,sans-serif"
                      fontSize="16"
                      fontWeight="600"
                      fill="#3B4A66"
                      textAnchor="start"
                    >
                      {t('Quick to do')}
                    </text>
                    <text
                      x="1160"
                      y="552"
                      fontFamily="Inter,sans-serif"
                      fontSize="16"
                      fontWeight="600"
                      fill="#3B4A66"
                      textAnchor="end"
                    >
                      {t('Takes longer')}
                    </text>
                    <text
                      transform="rotate(-90 64 520)"
                      x="64"
                      y="520"
                      fontFamily="Inter,sans-serif"
                      fontSize="16"
                      fontWeight="600"
                      fill="#3B4A66"
                      textAnchor="start"
                    >
                      {t('Lower value')}
                    </text>
                    <text
                      transform="rotate(-90 64 140)"
                      x="64"
                      y="140"
                      fontFamily="Inter,sans-serif"
                      fontSize="16"
                      fontWeight="600"
                      fill="#3B4A66"
                      textAnchor="start"
                    >
                      {t('Higher value')}
                    </text>
                  </svg>
                  <button
                    type="button"
                    className={view.p0}
                    onClick={view.q_0}
                    onMouseEnter={view.q_0}
                    aria-pressed={view.r_0}
                    style={{ position: 'absolute', left: '20.83%', top: '25.00%' }}
                  >
                    {t('AI readiness assessment')}
                  </button>
                  <button
                    type="button"
                    className={view.p1}
                    onClick={view.q_1}
                    onMouseEnter={view.q_1}
                    aria-pressed={view.r_1}
                    style={{ position: 'absolute', left: '40.00%', top: '39.29%' }}
                  >
                    {t('Strategy and roadmap')}
                  </button>
                  <button
                    type="button"
                    className={view.p2}
                    onClick={view.q_2}
                    onMouseEnter={view.q_2}
                    aria-pressed={view.r_2}
                    style={{ position: 'absolute', left: '25.00%', top: '41.96%' }}
                  >
                    {t('Process analysis')}
                  </button>
                  <button
                    type="button"
                    className={view.p3}
                    onClick={view.q_3}
                    onMouseEnter={view.q_3}
                    aria-pressed={view.r_3}
                    style={{ position: 'absolute', left: '66.67%', top: '21.43%' }}
                  >
                    {t('Opportunity identification')}
                  </button>
                  <button
                    type="button"
                    className={view.p4}
                    onClick={view.q_4}
                    onMouseEnter={view.q_4}
                    aria-pressed={view.r_4}
                    style={{ position: 'absolute', left: '81.67%', top: '41.07%' }}
                  >
                    {t('Technology and vendor evaluation')}
                  </button>
                  <button
                    type="button"
                    className={view.p5}
                    onClick={view.q_5}
                    onMouseEnter={view.q_5}
                    aria-pressed={view.r_5}
                    style={{ position: 'absolute', left: '57.50%', top: '58.93%' }}
                  >
                    {t('Cost, benefit and ROI analysis')}
                  </button>
                  <button
                    type="button"
                    className={view.p6}
                    onClick={view.q_6}
                    onMouseEnter={view.q_6}
                    aria-pressed={view.r_6}
                    style={{ position: 'absolute', left: '35.00%', top: '75.00%' }}
                  >
                    {t('Governance and risk assessment')}
                  </button>
                  <button
                    type="button"
                    className={view.p7}
                    onClick={view.q_7}
                    onMouseEnter={view.q_7}
                    aria-pressed={view.r_7}
                    style={{ position: 'absolute', left: '77.50%', top: '76.79%' }}
                  >
                    {t('Adoption planning')}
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
                        <h3 className="h3">{t('AI readiness assessment')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Check your data, systems and team before spending.')}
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
                        <h3 className="h3">{t('Strategy and roadmap')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('A phased plan tied to business goals.')}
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
                        <h3 className="h3">{t('Process analysis')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Find where time is really going.')}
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
                        <h3 className="h3">{t('Opportunity identification')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Rank tasks by value and effort.')}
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
                        <h3 className="h3">{t('Technology and vendor evaluation')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Compare options on your terms.')}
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
                        <h3 className="h3">{t('Cost, benefit and ROI analysis')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('See likely costs before you commit.')}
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
                        <h3 className="h3">{t('Governance and risk assessment')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Know the risks early.')}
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
                        <h3 className="h3">{t('Adoption planning')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Prepare people, not only software.')}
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
                  <h2 className="h2">{t('What matters most to you?')}</h2>
                  <p className="lead" style={{ marginTop: '14px', maxWidth: '460px' }}>
                    {t('Pick a goal and watch the order of projects change.')}
                  </p>
                  <p className="note" style={{ marginTop: '20px', maxWidth: '460px' }}>
                    {t(
                      'The examples presented illustrate potential AI applications. Actual capabilities, costs and outcomes depend on your needs, data, systems and agreed scope.',
                    )}
                  </p>
                </div>
                <div>
                  <div className="row">
                    {(view.gs || []).map((g, i) => (
                      <button key={i} type="button" className={g.cls} onClick={g.go}>
                        {t(g.n)}
                      </button>
                    ))}
                  </div>
                  <div style={{ display: 'grid', gap: '14px', marginTop: '24px' }}>
                    {(view.rk || []).map((r, i) => (
                      <div
                        key={i}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'minmax(0,1fr) 64px',
                          gap: '4px 14px',
                          alignItems: 'center',
                        }}
                      >
                        <b style={{ font: '700 18px/1.3 Manrope,sans-serif' }}>{t(r.n)}</b>
                        <span className="note" style={{ textAlign: 'right' }}>
                          {t(r.tag)}
                        </span>
                        <span
                          style={{
                            gridColumn: '1/-1',
                            height: '14px',
                            borderRadius: '7px',
                            background: '#DCE7FA',
                          }}
                        >
                          <span
                            style={css(
                              `display:block;height:14px;border-radius:7px;background:${r.c};width:${r.w};transition:width .5s`,
                            )}
                          />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
            <section className="sec">
              <div className="w">
                <div className="two" style={{ alignItems: 'end' }}>
                  <h2 className="h2">{t('Where it helps first')}</h2>
                  <p className="lead" style={{ maxWidth: '460px' }}>
                    {t('You leave with a plan your team can explain in one minute, not a slide deck.')}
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
                      <h3 className="h3">{t('Accounts team')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t(
                          'Forty invoices a day are typed by hand. We rank invoice reading first, because it repeats and is easy to check.',
                        )}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Service desk')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t(
                          'The same ten questions arrive every morning. We suggest drafted replies before a chatbot.',
                        )}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Leadership')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t(
                          'Three vendors promise the same thing. We compare them on cost, risk and fit with your systems.',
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
                      src={img('/assets/ai-branch.webp')}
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
                      {t('One hour with the people who do the work')}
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
                      {t('A few recent examples of the task')}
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
                      {t('A person who can make decisions')}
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
                      {t('Hours spent on the task, before and after')}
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
                      {t('Errors found in review')}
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
                      {t('Cost for each completed item')}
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
                    d="M4 60Q120 10 240 60Q360 110 480 60Q600 10 720 60Q840 110 960 60Q1080 10 1200 60"
                    fill="none"
                    stroke="#C5D5EF"
                    strokeWidth="3"
                  />
                  <path
                    className="draw"
                    pathLength="1"
                    d="M4 60Q120 10 240 60Q360 110 480 60Q600 10 720 60Q840 110 960 60Q1080 10 1200 60"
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
                      {t('Discover')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Understand your objectives, challenges and existing processes.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('2')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Assess')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Evaluate readiness, data, technology and workforce skills.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('3')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Identify')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Prioritize high-value AI and automation opportunities.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('4')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Evaluate')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Analyze feasibility, costs, potential ROI and governance needs.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('5')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Plan')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Agree a phased roadmap and how success is measured.')}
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
                      {t('AI readiness assessment')}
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
                      {t('Business process analysis')}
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
                      {t('Prioritized opportunities')}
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
                      {t('Technology recommendations')}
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
                      {t('Preliminary cost-benefit analysis')}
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
                      {t('Implementation roadmap')}
                    </li>
                  </ul>
                </div>
                <div className="card" style={{ padding: 'clamp(26px,3vw,40px)' }}>
                  <h2 className="h3" style={{ fontSize: '28px' }}>
                    {t('Pricing and engagement')}
                  </h2>
                  <p className="lead" style={{ margin: '14px 0 22px' }}>
                    {t(
                      'The AI readiness assessment is complimentary. Detailed consulting, planning and implementation are priced by scope and complexity.',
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
                      {t('Is AI suitable for small businesses?')}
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
                        'Absolutely. Businesses of every size can benefit from AI. We help identify affordable opportunities that align with your immediate needs, available resources and long-term objectives.',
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
                      {t('Do you offer a free AI consultation?')}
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
                        'Yes. The complimentary AI readiness assessment covers your business challenges, potential automation opportunities and suitable next steps.',
                      )}
                    </p>
                  </details>
                  <details className="fq">
                    <summary>
                      {t('Can we start with a small project?')}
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
                        'Yes. We encourage a focused pilot that addresses one business challenge, so you can evaluate performance, costs and benefits before expanding.',
                      )}
                    </p>
                  </details>
                </div>
              </div>
            </section>
            <section style={{ paddingBottom: '40px' }}>
              <div className="w">
                <a
                  href={link('/services/custom-ai')}
                  className="zoom"
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '220px',
                    borderRadius: '28px',
                    overflow: 'hidden',
                  }}
                >
                  <img className="fit" src={img('/assets/svc-custom.webp')} alt="" />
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
                      {t('Custom AI Solutions')}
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
          <SiteFooter page="AI Consulting & Strategy" />
        </div>
      </div>
    );
  }
}
