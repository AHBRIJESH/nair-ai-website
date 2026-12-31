'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { calm } from '@/lib/client/motion';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const O = [
  ['Omar updates the price list', 'That one is clear in the notes. Look for a line where AI had to guess.'],
  [
    'Launch on the 14th',
    'Good eye. The notes say “or maybe the week after”, so AI turned a maybe into a fact.',
  ],
  [
    'Someone calls the supplier',
    'Close. It has no owner, which needs fixing, but AI did not invent anything here.',
  ],
];
const CP = [
  ['AI fundamentals', 'What AI can and cannot do.'],
  ['Executive sessions', 'Choose projects and manage risk.'],
  ['Prompt writing', 'Ask clearly, get useful answers.'],
  ['Agents and workflows', 'Work alongside automation.'],
  ['Responsible AI', 'Privacy and safe use in daily work.'],
  ['Industry-specific training', 'Examples from your own field.'],
  ['Company-branded e-learning', 'Your policies, your look.'],
  ['Assessments', 'Check understanding, not attendance.'],
  ['Change management', 'Help people through the shift.'],
];

export default class TrainingPage extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { x: 50, cp: 0, ...{ o: -1 } };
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
      os: O.map((o, i) => ({
        n: o[0],
        go: () => update({ o: i }),
        b: state.o === i ? (i === 1 ? '#1D4FD0' : '#C40511') : '#C5D5EF',
        bg: state.o === i ? (i === 1 ? '#EFF5FF' : '#FDE9EA') : '#fff',
      })),
      fb: state.o < 0 ? 'Choose one line.' : O[state.o][1],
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
                      {t('AI Training & Adoption')}
                    </p>
                    <h1 className="h1" style={{ marginTop: '12px' }}>
                      {t('Give your workforce the skills to succeed with AI')}
                    </h1>
                  </div>
                  <div>
                    <p className="lead">
                      {t(
                        'Equip your leadership and employees with the knowledge, practical skills and confidence to use artificial intelligence effectively, securely and responsibly.',
                      )}
                    </p>
                    <div className="row" style={{ marginTop: '22px' }}>
                      <a className="btn red" href={link('/book')}>
                        {t('Ask About Free AI Training')}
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
                        src={img('/assets/svc-training.webp')}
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
                        <span>{t('Every role has its lesson')}</span>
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
                        <span>{t('Three checks before sharing')}</span>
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
                        <span>{t('Clear do and do not list')}</span>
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
                        <span>{t('Practice with real tasks')}</span>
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
                        src={img('/assets/svc-training.webp')}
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
                        {t('One person knows the tool')}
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
                        {t('Answers copied unchecked')}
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
                        {t('“Is this allowed?”')}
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
                        {t('A slide deck nobody opens')}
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
                    {t('Organizations buy AI tools before preparing the people who use them.')}
                  </li>
                  <li
                    className="rv"
                    style={{
                      font: '600 clamp(21px,1.9vw,27px)/1.4 Manrope,sans-serif',
                      padding: '20px 0',
                      borderBottom: '1px solid #C5D5EF',
                    }}
                  >
                    {t('Usage is inconsistent, and results go unchecked.')}
                  </li>
                  <li
                    className="rv"
                    style={{
                      font: '600 clamp(21px,1.9vw,27px)/1.4 Manrope,sans-serif',
                      padding: '20px 0',
                      borderBottom: '1px solid #C5D5EF',
                    }}
                  >
                    {t('Resistance to change slows down good ideas.')}
                  </li>
                </ul>
              </div>
            </section>
            <section className="sec">
              <div className="w">
                <div className="two" style={{ alignItems: 'end' }}>
                  <h2 className="h2">{t('What we can do for you')}</h2>
                  <p className="lead" style={{ maxWidth: '480px' }}>
                    {t('Nine steps from the first question to daily confidence. Climb at your own pace.')}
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
                    <path d="M60 520H180V540H60Z" fill="#E9F1FF" />
                    <path d="M60 520h120" stroke="#102B54" strokeWidth="5" />
                    <path d="M180 468H300V540H180Z" fill="#DCE8FC" />
                    <path d="M180 468h120" stroke="#102B54" strokeWidth="5" />
                    <path d="M300 416H420V540H300Z" fill="#E9F1FF" />
                    <path d="M300 416h120" stroke="#102B54" strokeWidth="5" />
                    <path d="M420 364H540V540H420Z" fill="#DCE8FC" />
                    <path d="M420 364h120" stroke="#102B54" strokeWidth="5" />
                    <path d="M540 312H660V540H540Z" fill="#E9F1FF" />
                    <path d="M540 312h120" stroke="#102B54" strokeWidth="5" />
                    <path d="M660 260H780V540H660Z" fill="#DCE8FC" />
                    <path d="M660 260h120" stroke="#102B54" strokeWidth="5" />
                    <path d="M780 208H900V540H780Z" fill="#E9F1FF" />
                    <path d="M780 208h120" stroke="#102B54" strokeWidth="5" />
                    <path d="M900 156H1020V540H900Z" fill="#DCE8FC" />
                    <path d="M900 156h120" stroke="#102B54" strokeWidth="5" />
                    <path d="M1020 104H1140V540H1020Z" fill="#E9F1FF" />
                    <path d="M1020 104h120" stroke="#E30613" strokeWidth="5" />
                  </svg>
                  <button
                    type="button"
                    className={view.p0}
                    onClick={view.q_0}
                    onMouseEnter={view.q_0}
                    aria-pressed={view.r_0}
                    style={{ position: 'absolute', left: '10.00%', top: '87.14%' }}
                  >
                    {t('1')}
                  </button>
                  <button
                    type="button"
                    className={view.p1}
                    onClick={view.q_1}
                    onMouseEnter={view.q_1}
                    aria-pressed={view.r_1}
                    style={{ position: 'absolute', left: '20.00%', top: '77.86%' }}
                  >
                    {t('2')}
                  </button>
                  <button
                    type="button"
                    className={view.p2}
                    onClick={view.q_2}
                    onMouseEnter={view.q_2}
                    aria-pressed={view.r_2}
                    style={{ position: 'absolute', left: '30.00%', top: '68.57%' }}
                  >
                    {t('3')}
                  </button>
                  <button
                    type="button"
                    className={view.p3}
                    onClick={view.q_3}
                    onMouseEnter={view.q_3}
                    aria-pressed={view.r_3}
                    style={{ position: 'absolute', left: '40.00%', top: '59.29%' }}
                  >
                    {t('4')}
                  </button>
                  <button
                    type="button"
                    className={view.p4}
                    onClick={view.q_4}
                    onMouseEnter={view.q_4}
                    aria-pressed={view.r_4}
                    style={{ position: 'absolute', left: '50.00%', top: '50.00%' }}
                  >
                    {t('5')}
                  </button>
                  <button
                    type="button"
                    className={view.p5}
                    onClick={view.q_5}
                    onMouseEnter={view.q_5}
                    aria-pressed={view.r_5}
                    style={{ position: 'absolute', left: '60.00%', top: '40.71%' }}
                  >
                    {t('6')}
                  </button>
                  <button
                    type="button"
                    className={view.p6}
                    onClick={view.q_6}
                    onMouseEnter={view.q_6}
                    aria-pressed={view.r_6}
                    style={{ position: 'absolute', left: '70.00%', top: '31.43%' }}
                  >
                    {t('7')}
                  </button>
                  <button
                    type="button"
                    className={view.p7}
                    onClick={view.q_7}
                    onMouseEnter={view.q_7}
                    aria-pressed={view.r_7}
                    style={{ position: 'absolute', left: '80.00%', top: '22.14%' }}
                  >
                    {t('8')}
                  </button>
                  <button
                    type="button"
                    className={view.p8}
                    onClick={view.q_8}
                    onMouseEnter={view.q_8}
                    aria-pressed={view.r_8}
                    style={{ position: 'absolute', left: '90.00%', top: '12.86%' }}
                  >
                    {t('9')}
                  </button>
                  <div
                    style={{ position: 'absolute', left: '4%', top: '4%', maxWidth: '420px' }}
                    aria-live="polite"
                  >
                    <h3 className="h2" style={{ fontSize: '36px' }}>
                      {t(view.cT)}
                    </h3>
                    <p className="lead" style={{ marginTop: '8px' }}>
                      {t(view.cD)}
                    </p>
                  </div>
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
                        <h3 className="h3">{t('AI fundamentals')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('What AI can and cannot do.')}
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
                        <h3 className="h3">{t('Executive sessions')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Choose projects and manage risk.')}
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
                        <h3 className="h3">{t('Prompt writing')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Ask clearly, get useful answers.')}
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
                        <h3 className="h3">{t('Agents and workflows')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Work alongside automation.')}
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
                        <h3 className="h3">{t('Responsible AI')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Privacy and safe use in daily work.')}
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
                        <h3 className="h3">{t('Industry-specific training')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Examples from your own field.')}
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
                        <h3 className="h3">{t('Company-branded e-learning')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Your policies, your look.')}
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
                        <h3 className="h3">{t('Assessments')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Check understanding, not attendance.')}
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
                        <h3 className="h3">{t('Change management')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Help people through the shift.')}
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
                  <h2 className="h2">{t('Take a one-minute lesson')}</h2>
                  <p className="lead" style={{ marginTop: '14px', maxWidth: '460px' }}>
                    {t('AI wrote this summary of a fictional meeting. Which line should you check first?')}
                  </p>
                  <p className="note" style={{ marginTop: '20px', maxWidth: '460px' }}>
                    {t(
                      'The examples presented illustrate potential AI applications. Actual capabilities, costs and outcomes depend on your needs, data, systems and agreed scope.',
                    )}
                  </p>
                </div>
                <div>
                  <div className="card" style={{ padding: '20px', fontSize: '16px', color: '#3B4A66' }}>
                    <b style={{ color: '#06142E' }}>{t('Meeting notes.')}</b>{' '}
                    {t(
                      '“Omar will update the price list. We should probably call the supplier. Launch is on the 14th, or maybe the week after.”',
                    )}
                  </div>
                  <div style={{ display: 'grid', gap: '10px', marginTop: '16px' }}>
                    {(view.os || []).map((o, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={o.go}
                        style={css(
                          `min-height:58px;padding:14px 18px;border-radius:14px;border:2px solid ${o.b};background:${o.bg};font:600 17px/1.4 Inter,sans-serif`,
                        )}
                      >
                        {t(o.n)}
                      </button>
                    ))}
                  </div>
                  <p
                    style={{ marginTop: '16px', font: '600 18px/1.5 Manrope,sans-serif', minHeight: '54px' }}
                    aria-live="polite"
                  >
                    {t(view.fb)}
                  </p>
                </div>
              </div>
            </section>
            <section className="sec">
              <div className="w">
                <div className="two" style={{ alignItems: 'end' }}>
                  <h2 className="h2">{t('Where it helps first')}</h2>
                  <p className="lead" style={{ maxWidth: '460px' }}>
                    {t(
                      'People learn AI by using it on their own work, so every lesson ends with a real task.',
                    )}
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
                      <h3 className="h3">{t('Leaders')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t(
                          'Choose the right projects, ask better questions of vendors and understand the risks.',
                        )}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Office teams')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Write clear requests, check the answer and keep private details out.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Specialists')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Practice with scenarios from your own field instead of generic demos.')}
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
                      src={img('/assets/ai-orb.webp')}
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
                      {t('The roles to be trained')}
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
                      {t('Your AI policy, or a wish to write one')}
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
                      {t('A few everyday tasks to practice on')}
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
                      {t('Quiz results before and after')}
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
                      {t('People using approved tools each week')}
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
                      {t('Mistakes caught before sharing')}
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
                      {t('Assess')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Identify roles, existing knowledge and learning needs.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('2')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Customize')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Adapt content to your processes and policies.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('3')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Deliver')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Online learning, workshops and demonstrations.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('4')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Practice')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Work through realistic business scenarios.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('5')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Evaluate')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Quizzes and knowledge assessments.')}
                    </p>
                  </li>
                  <li className="rv" style={{ paddingTop: '8px' }}>
                    <b style={{ font: '800 40px/1 Manrope,sans-serif', color: '#102B54' }}>{t('6')}</b>
                    <h3 className="h3" style={{ marginTop: '12px' }}>
                      {t('Support')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66', fontSize: '16px' }}>
                      {t('Continued help as tools and teams change.')}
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
                      {t('Customized training program')}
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
                      {t('Executive awareness session')}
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
                      {t('Role-based materials')}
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
                      {t('Company-branded e-learning')}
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
                      {t('Practical exercises')}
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
                      {t('Progress reporting')}
                    </li>
                  </ul>
                </div>
                <div className="card" style={{ padding: 'clamp(26px,3vw,40px)' }}>
                  <h2 className="h3" style={{ fontSize: '28px' }}>
                    {t('Pricing and engagement')}
                  </h2>
                  <p className="lead" style={{ margin: '14px 0 22px' }}>
                    {t(
                      'Ask us about free customized AI training. It is available with selected offerings, subject to eligibility, scope and availability.',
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
                      {t('Do you provide AI training for employees?')}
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
                        'Yes. We offer customized AI training for business owners, executives, managers and employees across departments.',
                      )}
                    </p>
                  </details>
                  <details className="fq">
                    <summary>
                      {t('Can training be customized for our organization?')}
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
                        'Yes. Programs can include your branding, industry examples, internal policies, job responsibilities and approved AI tools.',
                      )}
                    </p>
                  </details>
                  <details className="fq">
                    <summary>
                      {t('Do you offer complimentary AI training?')}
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
                        'Complimentary AI awareness training is available as part of selected offerings. Contact us to discuss eligibility and availability.',
                      )}
                    </p>
                  </details>
                  <details className="fq">
                    <summary>
                      {t('Is your AI training available online?')}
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
                        'Yes. Online options can include video lessons, practical examples, interactive assessments and progress tracking.',
                      )}
                    </p>
                  </details>
                </div>
              </div>
            </section>
            <section style={{ paddingBottom: '40px' }}>
              <div className="w">
                <a
                  href={link('/services/consulting')}
                  className="zoom"
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '220px',
                    borderRadius: '28px',
                    overflow: 'hidden',
                  }}
                >
                  <img className="fit" src={img('/assets/svc-strategy.webp')} alt="" />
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
                      {t('AI Consulting & Strategy')}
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
          <SiteFooter page="AI Training & Adoption" />
        </div>
      </div>
    );
  }
}
