'use client';

import React from 'react';
import PageSections from '@/components/site/PageSections';
import MeetingPicker from '@/components/sections/MeetingPicker';
import SiteOverlays from '@/components/layout/SiteOverlays';
import BrandLogo from '@/components/layout/BrandLogo';
import { calm } from '@/lib/client/motion';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const X = [
    [
      'A patient’s form arrives before the visit. Four fields are complete and one is not.',
      'AI reads every field in seconds and points to the blank one.',
      'A polite message is written, using wording your clinic approved. It waits.',
      'A nurse checks and sends it. The visit starts on time.',
    ],
    [
      'Stock levels update from your sales system.',
      'AI compares them with expected demand for the coming week.',
      'Umbrellas will run short. A reorder is suggested, with the reason.',
      'The buyer changes the number and confirms. The shelf is full on Monday.',
    ],
    [
      'A floor plan is uploaded by the site team.',
      'AI measures the rooms and counts windows and doors.',
      'A quote is drafted with your own rates, line by line.',
      'The estimator adjusts what only experience can see, then signs.',
    ],
  ],
  CN = ['Clinics', 'Shops', 'Builders'];

export default class CampaignPage extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { c: 0, k: 0 };
  }
  componentDidMount() {
    if (calm()) return;
    this.ti = setInterval(() => this.setState((o) => ({ k: (o.k + 1) % 4 })), 3800);
  }
  componentWillUnmount() {
    clearInterval(this.ti);
  }
  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      v0: state.c === 0,
      v1: state.c === 1,
      v2: state.c === 2,
      t0: X[0][state.k],
      t1x: 0,
      ...Object.fromEntries([0, 1, 2].map((j) => ['t' + j, X[j][state.k]])),
      cs: CN.map((n, i) => ({
        n,
        on: i === state.c,
        bg: i === state.c ? '#fff' : 'transparent',
        c: i === state.c ? '#102B54' : '#fff',
        go: () => update({ c: i, k: 0 }),
      })),
      lT: () => dispatchEvent(new CustomEvent('nair', { detail: 'terms' })),
      lP: () => dispatchEvent(new CustomEvent('nair', { detail: 'privacy' })),
      ...Object.fromEntries(
        [1, 2, 3].flatMap((n) => {
          const on = state.k >= n;
          return [
            ['o' + n, on ? 1 : 0],
            ['h' + n, on ? 0 : 1],
            ['m' + n, 0],
            ['n' + n, on ? 0 : 16],
          ];
        }),
      ),
      s1: state.k === 1 ? 1 : 0,
      bx: 0,
      by: state.k >= 2 ? -96 : 0,
    };
  }

  render() {
    const view = this.values();
    const { t, img, link } = contentFor(this.context);
    return (
      <div className="pg">
        <header style={{ position: 'absolute', inset: '0 0 auto', zIndex: '30' }}>
          <div style={{ background: '#102B54', color: '#fff' }}>
            <div
              className="w"
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '8px 14px',
                padding: '8px 0',
                fontSize: '14px',
              }}
            >
              <span>{t('Template preview, for the team. Choose a campaign:')}</span>
              {(view.cs || []).map((c, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={c.go}
                  aria-pressed={c.on}
                  style={css(
                    `min-height:44px;padding:4px 14px;border-radius:10px;font-weight:600;background:${c.bg};color:${c.c}`,
                  )}
                >
                  {t(c.n)}
                </button>
              ))}
            </div>
          </div>
          <div
            className="w"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '22px 0',
            }}
          >
            <a href={link('/')} aria-label="NAIR.AI home">
              <BrandLogo width="150" />
            </a>
          </div>
        </header>
        <main>
          <PageSections>
            {view.v0 ? (
              <div className="fade">
                <section
                  style={{
                    position: 'relative',
                    minHeight: 'min(860px,100vh)',
                    alignItems: 'flex-end',
                    overflow: 'hidden',
                  }}
                >
                  <div className="par" style={{ position: 'absolute', inset: '0' }}>
                    <img className="fit" src={img('/assets/hero-healthcare.webp')} alt="Clinics at work" />
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      inset: '0',
                      background:
                        'linear-gradient(90deg,rgba(255,255,255,.94) 26%,rgba(255,255,255,.55) 48%,rgba(255,255,255,0) 66%)',
                    }}
                  />
                  <div className="w" style={{ position: 'relative', padding: '150px 0 84px' }}>
                    <div style={{ maxWidth: '640px' }}>
                      <p style={{ font: '700 20px/1.4 Manrope,sans-serif', color: '#C40511' }}>
                        {t('For clinics')}
                      </p>
                      <h1 className="h1" style={{ marginTop: '10px' }}>
                        {t('Give your front desk its mornings back')}
                      </h1>
                      <p className="lead" style={{ marginTop: '18px', maxWidth: '500px', color: '#06142E' }}>
                        {t(
                          'AI checks intake forms and prepares reminders. Your staff approve every message.',
                        )}
                      </p>
                      <div className="row" style={{ marginTop: '28px' }}>
                        <a className="btn red" href="#book">
                          {t('Book my free 30 minutes')}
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
                </section>
                <section className="sec">
                  <div className="w">
                    <h2 className="h2" style={{ maxWidth: '640px' }}>
                      {t('Watch one task from start to finish')}
                    </h2>
                    <div style={{ marginTop: '34px' }}>
                      <div className="scn" style={{ background: '#EFF5FF' }}>
                        <svg
                          viewBox="0 0 1200 480"
                          width="100%"
                          role="img"
                          aria-label="A patient’s form arrives before the visit. Four fields are complete and one is not. AI reads every field in seconds and points to the blank one. A polite message is written, using wording your clinic approved. It waits. A nurse checks and sends it. The visit starts on time."
                          style={{ display: 'block', minWidth: '820px' }}
                        >
                          <defs>
                            <filter id="sh" x="-20%" y="-20%" width="140%" height="150%">
                              <feDropShadow
                                dx="0"
                                dy="10"
                                stdDeviation="12"
                                floodColor="#06142E"
                                floodOpacity=".16"
                              />
                            </filter>
                          </defs>
                          <g filter="url(#sh)">
                            <rect x="110" y="40" width="440" height="400" rx="18" fill="#fff" />
                          </g>
                          <text
                            x="142"
                            y="86"
                            fontFamily="Manrope,sans-serif"
                            fontSize="24"
                            fontWeight="800"
                            fill="#102B54"
                            textAnchor="start"
                          >
                            {t('Intake form')}
                          </text>
                          <text
                            x="142"
                            y="132"
                            fontFamily="Inter,sans-serif"
                            fontSize="14"
                            fontWeight="500"
                            fill="#3B4A66"
                            textAnchor="start"
                          >
                            {t('Full name')}
                          </text>
                          <path d="M142 166H518" stroke="#C5D5EF" strokeWidth="1.500" />
                          <text
                            x="142"
                            y="158"
                            fontFamily="Inter,sans-serif"
                            fontSize="17"
                            fontWeight="600"
                            fill="#102B54"
                            textAnchor="start"
                          >
                            {t('Maya Cole')}
                          </text>
                          <text
                            x="142"
                            y="194"
                            fontFamily="Inter,sans-serif"
                            fontSize="14"
                            fontWeight="500"
                            fill="#3B4A66"
                            textAnchor="start"
                          >
                            {t('Date of visit')}
                          </text>
                          <path d="M142 228H518" stroke="#C5D5EF" strokeWidth="1.500" />
                          <text
                            x="142"
                            y="220"
                            fontFamily="Inter,sans-serif"
                            fontSize="17"
                            fontWeight="600"
                            fill="#102B54"
                            textAnchor="start"
                          >
                            {t('Tuesday, 9:30')}
                          </text>
                          <text
                            x="142"
                            y="256"
                            fontFamily="Inter,sans-serif"
                            fontSize="14"
                            fontWeight="500"
                            fill="#3B4A66"
                            textAnchor="start"
                          >
                            {t('Insurance number')}
                          </text>
                          <path d="M142 290H518" stroke="#C5D5EF" strokeWidth="1.500" />
                          <text
                            x="142"
                            y="318"
                            fontFamily="Inter,sans-serif"
                            fontSize="14"
                            fontWeight="500"
                            fill="#3B4A66"
                            textAnchor="start"
                          >
                            {t('Current medicines')}
                          </text>
                          <path d="M142 352H518" stroke="#C5D5EF" strokeWidth="1.500" />
                          <text
                            x="142"
                            y="344"
                            fontFamily="Inter,sans-serif"
                            fontSize="17"
                            fontWeight="600"
                            fill="#102B54"
                            textAnchor="start"
                          >
                            {t('Listed, 2 items')}
                          </text>
                          <text
                            x="142"
                            y="380"
                            fontFamily="Inter,sans-serif"
                            fontSize="14"
                            fontWeight="500"
                            fill="#3B4A66"
                            textAnchor="start"
                          >
                            {t('Signature')}
                          </text>
                          <path d="M142 414H518" stroke="#C5D5EF" strokeWidth="1.500" />
                          <text
                            x="142"
                            y="406"
                            fontFamily="Inter,sans-serif"
                            fontSize="17"
                            fontWeight="600"
                            fill="#102B54"
                            textAnchor="start"
                          >
                            {t('Signed')}
                          </text>
                          <g
                            className="ph"
                            style={css(`opacity:${view.o1};transform:translate(${view.m1}px,${view.n1}px)`)}
                          >
                            <rect
                              x="130"
                              y="238"
                              width="400"
                              height="60"
                              rx="10"
                              fill="none"
                              stroke="#E30613"
                              strokeWidth="3"
                            />
                            <g filter="url(#sh)">
                              <rect x="600" y="60" width="300" height="110" rx="16" fill="#fff" />
                            </g>
                            <rect x="600" y="78" width="5" height="74" rx="2.500" fill="#E30613" />
                            <text
                              x="622"
                              y="94"
                              fontFamily="Manrope,sans-serif"
                              fontSize="18"
                              fontWeight="800"
                              fill="#E30613"
                              textAnchor="start"
                            >
                              {t('One field is missing')}
                            </text>
                            <text
                              x="622"
                              y="122"
                              fontFamily="Inter,sans-serif"
                              fontSize="15"
                              fontWeight="500"
                              fill="#3B4A66"
                              textAnchor="start"
                            >
                              {t('Insurance number is blank')}
                            </text>
                            <text
                              x="622"
                              y="148"
                              fontFamily="Inter,sans-serif"
                              fontSize="15"
                              fontWeight="500"
                              fill="#3B4A66"
                              textAnchor="start"
                            >
                              {t('Everything else is complete')}
                            </text>
                          </g>
                          <rect
                            className="ph scanl"
                            x="110"
                            y="40"
                            width="440"
                            height="3"
                            fill="#2563EB"
                            style={css(`opacity:${view.s1}`)}
                          />
                          <g
                            className="ph"
                            style={css(`opacity:${view.o2};transform:translate(${view.m2}px,${view.n2}px)`)}
                          >
                            <g filter="url(#sh)">
                              <rect x="690" y="200" width="390" height="110" rx="16" fill="#fff" />
                            </g>
                            <rect x="690" y="218" width="5" height="74" rx="2.500" fill="#2563EB" />
                            <text
                              x="712"
                              y="234"
                              fontFamily="Manrope,sans-serif"
                              fontSize="18"
                              fontWeight="800"
                              fill="#2563EB"
                              textAnchor="start"
                            >
                              {t('Drafted message, not sent yet')}
                            </text>
                            <text
                              x="712"
                              y="262"
                              fontFamily="Inter,sans-serif"
                              fontSize="15"
                              fontWeight="500"
                              fill="#3B4A66"
                              textAnchor="start"
                            >
                              {t('“Hi Maya, could you reply with your')}
                            </text>
                            <text
                              x="712"
                              y="288"
                              fontFamily="Inter,sans-serif"
                              fontSize="15"
                              fontWeight="500"
                              fill="#3B4A66"
                              textAnchor="start"
                            >
                              {t('insurance number before Tuesday?”')}
                            </text>
                            <path
                              d="M530 268C610 268 620 260 690 250"
                              fill="none"
                              stroke="#2563EB"
                              strokeWidth="2.500"
                              strokeDasharray="5 7"
                            />
                          </g>
                          <g
                            className="ph"
                            style={css(`opacity:${view.o3};transform:translate(${view.m3}px,${view.n3}px)`)}
                          >
                            <text
                              x="142"
                              y="282"
                              fontFamily="Inter,sans-serif"
                              fontSize="17"
                              fontWeight="600"
                              fill="#102B54"
                              textAnchor="start"
                            >
                              {t('NW 4471 208')}
                            </text>
                            <circle cx="500" cy="276" r="13" fill="#2563EB" />
                            <path
                              d="M494.5 276.5l4 4 7.500-8.500"
                              fill="none"
                              stroke="#fff"
                              strokeWidth="2.600"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <g filter="url(#sh)">
                              <rect x="690" y="346" width="301" height="76" rx="38" fill="#fff" />
                            </g>
                            <circle cx="728" cy="384" r="24" fill="#E30613" />
                            <circle cx="728" cy="377" r="8" fill="#fff" />
                            <path d="M713 400a15 13 0 0 1 30 0" fill="#fff" />
                            <text
                              x="764"
                              y="380"
                              fontFamily="Manrope,sans-serif"
                              fontSize="17"
                              fontWeight="800"
                              fill="#102B54"
                              textAnchor="start"
                            >
                              {t('Approved by Nurse Lee')}
                            </text>
                            <text
                              x="764"
                              y="402"
                              fontFamily="Inter,sans-serif"
                              fontSize="14"
                              fontWeight="500"
                              fill="#3B4A66"
                              textAnchor="start"
                            >
                              {t('Sent at 9:12, form complete')}
                            </text>
                          </g>
                        </svg>
                      </div>
                    </div>
                    <p
                      aria-live="polite"
                      style={{
                        marginTop: '22px',
                        font: '600 clamp(20px,2vw,27px)/1.45 Manrope,sans-serif',
                        maxWidth: '820px',
                        minHeight: '80px',
                      }}
                    >
                      {t(view.t0)}
                    </p>
                  </div>
                </section>
                <section className="sec pearl">
                  <div className="w">
                    <h2 className="h2">{t('What could change for you')}</h2>
                    <div style={{ marginTop: '36px' }}>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))',
                          gap: '30px 40px',
                        }}
                      >
                        <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                          <h3 className="h3">{t('Fewer incomplete forms')}</h3>
                          <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                            {t('Gaps are found before the visit.')}
                          </p>
                        </div>
                        <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                          <h3 className="h3">{t('Reminders that go out')}</h3>
                          <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                            {t('Drafted for you, sent by your team.')}
                          </p>
                        </div>
                        <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                          <h3 className="h3">{t('Calmer mornings')}</h3>
                          <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                            {t('Staff start with a clear list.')}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
                <section className="sec" id="book">
                  <div className="w two" style={{ alignItems: 'start' }}>
                    <div>
                      <h2 className="h2">{t('Pick a time. Leave with a first step.')}</h2>
                      <ul style={{ display: 'grid', gap: '12px', marginTop: '22px' }}>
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
                          {t('Free, 30 minutes, with a person')}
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
                          {t('Sample records only, no private data')}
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
                          {t('Yours to keep, whatever you decide')}
                        </li>
                      </ul>
                      <div style={{ marginTop: '26px' }}>
                        <details className="fq">
                          <summary>
                            {t('Does AI make clinical decisions?')}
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
                              'No. The uses shown here are administrative. Clinical judgment stays with your clinicians.',
                            )}
                          </p>
                        </details>
                        <details className="fq">
                          <summary>
                            {t('What about patient privacy?')}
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
                              'We agree what AI may see before anything is built, and your privacy team reviews it.',
                            )}
                          </p>
                        </details>
                      </div>
                    </div>
                    <div>
                      <MeetingPicker />
                    </div>
                  </div>
                </section>
              </div>
            ) : null}
            {view.v1 ? (
              <div className="fade">
                <section
                  style={{
                    position: 'relative',
                    minHeight: 'min(860px,100vh)',
                    alignItems: 'flex-end',
                    overflow: 'hidden',
                  }}
                >
                  <div className="par" style={{ position: 'absolute', inset: '0' }}>
                    <img className="fit" src={img('/assets/ind-retail.webp')} alt="Shops at work" />
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      inset: '0',
                      background:
                        'linear-gradient(90deg,rgba(255,255,255,.94) 26%,rgba(255,255,255,.55) 48%,rgba(255,255,255,0) 66%)',
                    }}
                  />
                  <div className="w" style={{ position: 'relative', padding: '150px 0 84px' }}>
                    <div style={{ maxWidth: '640px' }}>
                      <p style={{ font: '700 20px/1.4 Manrope,sans-serif', color: '#C40511' }}>
                        {t('For shops')}
                      </p>
                      <h1 className="h1" style={{ marginTop: '10px' }}>
                        {t('Stop guessing what to reorder')}
                      </h1>
                      <p className="lead" style={{ marginTop: '18px', maxWidth: '500px', color: '#06142E' }}>
                        {t(
                          'AI compares your stock with next week’s demand and suggests what to buy. You decide.',
                        )}
                      </p>
                      <div className="row" style={{ marginTop: '28px' }}>
                        <a className="btn red" href="#book">
                          {t('Book my free 30 minutes')}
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
                </section>
                <section className="sec">
                  <div className="w">
                    <h2 className="h2" style={{ maxWidth: '640px' }}>
                      {t('Watch one task from start to finish')}
                    </h2>
                    <div style={{ marginTop: '34px' }}>
                      <div className="scn" style={{ background: '#EFF5FF' }}>
                        <svg
                          viewBox="0 0 1200 480"
                          width="100%"
                          role="img"
                          aria-label="Stock levels update from your sales system. AI compares them with expected demand for the coming week. Umbrellas will run short. A reorder is suggested, with the reason. The buyer changes the number and confirms. The shelf is full on Monday."
                          style={{ display: 'block', minWidth: '820px' }}
                        >
                          <defs>
                            <filter id="sh" x="-20%" y="-20%" width="140%" height="150%">
                              <feDropShadow
                                dx="0"
                                dy="10"
                                stdDeviation="12"
                                floodColor="#06142E"
                                floodOpacity=".16"
                              />
                            </filter>
                          </defs>
                          <path d="M80 380H850" stroke="#102B54" strokeWidth="8" strokeLinecap="round" />
                          <rect
                            x="110"
                            y="280.8"
                            width="96"
                            height="95.19999999999999"
                            rx="10"
                            fill="#F6B9BD"
                          />
                          <text
                            x="158"
                            y="412"
                            fontFamily="Inter,sans-serif"
                            fontSize="16"
                            fontWeight="600"
                            fill="#102B54"
                            textAnchor="middle"
                          >
                            {t('Umbrellas')}
                          </text>
                          <g
                            className="ph"
                            style={css(`opacity:${view.o1};transform:translate(${view.m1}px,${view.n1}px)`)}
                          >
                            <path
                              d="M98 107.20000000000005H218"
                              stroke="#E30613"
                              strokeWidth="4"
                              strokeDasharray="8 7"
                            />
                          </g>
                          <rect x="260" y="230.4" width="96" height="145.6" rx="10" fill="#BFD0EA" />
                          <text
                            x="308"
                            y="412"
                            fontFamily="Inter,sans-serif"
                            fontSize="16"
                            fontWeight="600"
                            fill="#102B54"
                            textAnchor="middle"
                          >
                            {t('Rain boots')}
                          </text>
                          <g
                            className="ph"
                            style={css(`opacity:${view.o1};transform:translate(${view.m1}px,${view.n1}px)`)}
                          >
                            <path d="M248 180.0H368" stroke="#2563EB" strokeWidth="4" strokeDasharray="8 7" />
                          </g>
                          <rect
                            x="410"
                            y="129.60000000000002"
                            width="96"
                            height="246.39999999999998"
                            rx="10"
                            fill="#BFD0EA"
                          />
                          <text
                            x="458"
                            y="412"
                            fontFamily="Inter,sans-serif"
                            fontSize="16"
                            fontWeight="600"
                            fill="#102B54"
                            textAnchor="middle"
                          >
                            {t('Sunglasses')}
                          </text>
                          <g
                            className="ph"
                            style={css(`opacity:${view.o1};transform:translate(${view.m1}px,${view.n1}px)`)}
                          >
                            <path d="M398 292.0H518" stroke="#2563EB" strokeWidth="4" strokeDasharray="8 7" />
                          </g>
                          <rect x="560" y="208.0" width="96" height="168.0" rx="10" fill="#BFD0EA" />
                          <text
                            x="608"
                            y="412"
                            fontFamily="Inter,sans-serif"
                            fontSize="16"
                            fontWeight="600"
                            fill="#102B54"
                            textAnchor="middle"
                          >
                            {t('Scarves')}
                          </text>
                          <g
                            className="ph"
                            style={css(`opacity:${view.o1};transform:translate(${view.m1}px,${view.n1}px)`)}
                          >
                            <path
                              d="M548 213.60000000000002H668"
                              stroke="#2563EB"
                              strokeWidth="4"
                              strokeDasharray="8 7"
                            />
                          </g>
                          <rect x="710" y="174.4" width="96" height="201.6" rx="10" fill="#BFD0EA" />
                          <text
                            x="758"
                            y="412"
                            fontFamily="Inter,sans-serif"
                            fontSize="16"
                            fontWeight="600"
                            fill="#102B54"
                            textAnchor="middle"
                          >
                            {t('Hats')}
                          </text>
                          <g
                            className="ph"
                            style={css(`opacity:${view.o1};transform:translate(${view.m1}px,${view.n1}px)`)}
                          >
                            <path
                              d="M698 191.20000000000002H818"
                              stroke="#2563EB"
                              strokeWidth="4"
                              strokeDasharray="8 7"
                            />
                          </g>
                          <text
                            x="80"
                            y="60"
                            fontFamily="Inter,sans-serif"
                            fontSize="15"
                            fontWeight="600"
                            fill="#3B4A66"
                            textAnchor="start"
                          >
                            {t('Stock today')}
                          </text>
                          <rect x="178" y="47" width="18" height="16" rx="4" fill="#BFD0EA" />
                          <g
                            className="ph"
                            style={css(`opacity:${view.o1};transform:translate(${view.m1}px,${view.n1}px)`)}
                          >
                            <text
                              x="222"
                              y="60"
                              fontFamily="Inter,sans-serif"
                              fontSize="15"
                              fontWeight="600"
                              fill="#3B4A66"
                              textAnchor="start"
                            >
                              {t('Expected demand next week')}
                            </text>
                            <path d="M446 55h40" stroke="#2563EB" strokeWidth="4" strokeDasharray="8 7" />
                          </g>
                          <g
                            className="ph"
                            style={css(`opacity:${view.o2};transform:translate(${view.m2}px,${view.n2}px)`)}
                          >
                            <g filter="url(#sh)">
                              <rect x="890" y="70" width="270" height="136" rx="16" fill="#fff" />
                            </g>
                            <rect x="890" y="88" width="5" height="100" rx="2.500" fill="#E30613" />
                            <text
                              x="912"
                              y="104"
                              fontFamily="Manrope,sans-serif"
                              fontSize="18"
                              fontWeight="800"
                              fill="#E30613"
                              textAnchor="start"
                            >
                              {t('Rain is forecast')}
                            </text>
                            <text
                              x="912"
                              y="132"
                              fontFamily="Inter,sans-serif"
                              fontSize="15"
                              fontWeight="500"
                              fill="#3B4A66"
                              textAnchor="start"
                            >
                              {t('Umbrellas will run short')}
                            </text>
                            <text
                              x="912"
                              y="158"
                              fontFamily="Inter,sans-serif"
                              fontSize="15"
                              fontWeight="500"
                              fill="#3B4A66"
                              textAnchor="start"
                            >
                              {t('Suggested reorder: 60')}
                            </text>
                            <text
                              x="912"
                              y="184"
                              fontFamily="Inter,sans-serif"
                              fontSize="15"
                              fontWeight="500"
                              fill="#3B4A66"
                              textAnchor="start"
                            >
                              {t('Hold sunglasses')}
                            </text>
                          </g>
                          <g
                            className="ph"
                            style={css(`opacity:${view.o3};transform:translate(${view.m3}px,${view.n3}px)`)}
                          >
                            <g>
                              <rect x="110" y="107" width="96" height="173" rx="10" fill="#2563EB" />
                            </g>
                            <text
                              x="158"
                              y="200"
                              fontFamily="Manrope,sans-serif"
                              fontSize="26"
                              fontWeight="800"
                              fill="#fff"
                              textAnchor="middle"
                            >
                              {t('+55')}
                            </text>
                          </g>
                          <g
                            className="ph"
                            style={css(`opacity:${view.o3};transform:translate(${view.m3}px,${view.n3}px)`)}
                          >
                            <g filter="url(#sh)">
                              <rect x="850" y="290" width="303" height="76" rx="38" fill="#fff" />
                            </g>
                            <circle cx="888" cy="328" r="24" fill="#E30613" />
                            <circle cx="888" cy="321" r="8" fill="#fff" />
                            <path d="M873 344a15 13 0 0 1 30 0" fill="#fff" />
                            <text
                              x="924"
                              y="324"
                              fontFamily="Manrope,sans-serif"
                              fontSize="17"
                              fontWeight="800"
                              fill="#102B54"
                              textAnchor="start"
                            >
                              {t('Buyer confirms')}
                            </text>
                            <text
                              x="924"
                              y="346"
                              fontFamily="Inter,sans-serif"
                              fontSize="14"
                              fontWeight="500"
                              fill="#3B4A66"
                              textAnchor="start"
                            >
                              {t('Changed 60 to 55 and ordered')}
                            </text>
                          </g>
                        </svg>
                      </div>
                    </div>
                    <p
                      aria-live="polite"
                      style={{
                        marginTop: '22px',
                        font: '600 clamp(20px,2vw,27px)/1.45 Manrope,sans-serif',
                        maxWidth: '820px',
                        minHeight: '80px',
                      }}
                    >
                      {t(view.t1)}
                    </p>
                  </div>
                </section>
                <section className="sec pearl">
                  <div className="w">
                    <h2 className="h2">{t('What could change for you')}</h2>
                    <div style={{ marginTop: '36px' }}>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))',
                          gap: '30px 40px',
                        }}
                      >
                        <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                          <h3 className="h3">{t('Best sellers in stock')}</h3>
                          <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                            {t('Warnings arrive before the shelf is empty.')}
                          </p>
                        </div>
                        <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                          <h3 className="h3">{t('Less money on slow items')}</h3>
                          <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                            {t('See what to hold, and why.')}
                          </p>
                        </div>
                        <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                          <h3 className="h3">{t('Faster replies')}</h3>
                          <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                            {t('Customer questions answered day and night.')}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
                <section className="sec" id="book">
                  <div className="w two" style={{ alignItems: 'start' }}>
                    <div>
                      <h2 className="h2">{t('Pick a time. Leave with a first step.')}</h2>
                      <ul style={{ display: 'grid', gap: '12px', marginTop: '22px' }}>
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
                          {t('Free, 30 minutes, with a person')}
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
                          {t('Sample records only, no private data')}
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
                          {t('Yours to keep, whatever you decide')}
                        </li>
                      </ul>
                      <div style={{ marginTop: '26px' }}>
                        <details className="fq">
                          <summary>
                            {t('How much sales history do we need?')}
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
                              'It depends on the product. We look at your data first and tell you what is realistic.',
                            )}
                          </p>
                        </details>
                        <details className="fq">
                          <summary>
                            {t('Will it order stock on its own?')}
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
                              'Only if you ask for that. Most teams begin with suggestions a buyer confirms.',
                            )}
                          </p>
                        </details>
                      </div>
                    </div>
                    <div>
                      <MeetingPicker />
                    </div>
                  </div>
                </section>
              </div>
            ) : null}
            {view.v2 ? (
              <div className="fade">
                <section
                  style={{
                    position: 'relative',
                    minHeight: 'min(860px,100vh)',
                    alignItems: 'flex-end',
                    overflow: 'hidden',
                  }}
                >
                  <div className="par" style={{ position: 'absolute', inset: '0' }}>
                    <img className="fit" src={img('/assets/ind-construction.webp')} alt="Builders at work" />
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      inset: '0',
                      background:
                        'linear-gradient(90deg,rgba(255,255,255,.94) 26%,rgba(255,255,255,.55) 48%,rgba(255,255,255,0) 66%)',
                    }}
                  />
                  <div className="w" style={{ position: 'relative', padding: '150px 0 84px' }}>
                    <div style={{ maxWidth: '640px' }}>
                      <p style={{ font: '700 20px/1.4 Manrope,sans-serif', color: '#C40511' }}>
                        {t('For builders')}
                      </p>
                      <h1 className="h1" style={{ marginTop: '10px' }}>
                        {t('Send the quote before the deadline')}
                      </h1>
                      <p className="lead" style={{ marginTop: '18px', maxWidth: '500px', color: '#06142E' }}>
                        {t(
                          'AI measures the plan and drafts the quotation with your rates. Your estimator signs it.',
                        )}
                      </p>
                      <div className="row" style={{ marginTop: '28px' }}>
                        <a className="btn red" href="#book">
                          {t('Book my free 30 minutes')}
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
                </section>
                <section className="sec">
                  <div className="w">
                    <h2 className="h2" style={{ maxWidth: '640px' }}>
                      {t('Watch one task from start to finish')}
                    </h2>
                    <div style={{ marginTop: '34px' }}>
                      <div className="scn" style={{ background: '#143A78' }}>
                        <svg
                          viewBox="0 0 1200 480"
                          width="100%"
                          role="img"
                          aria-label="A floor plan is uploaded by the site team. AI measures the rooms and counts windows and doors. A quote is drafted with your own rates, line by line. The estimator adjusts what only experience can see, then signs."
                          style={{ display: 'block', minWidth: '820px' }}
                        >
                          <defs>
                            <filter id="sh" x="-20%" y="-20%" width="140%" height="150%">
                              <feDropShadow
                                dx="0"
                                dy="10"
                                stdDeviation="12"
                                floodColor="#06142E"
                                floodOpacity=".16"
                              />
                            </filter>
                          </defs>
                          <g fill="none" stroke="#fff" strokeWidth="5">
                            <path d="M90 60H640V400H90Z" />
                            <path d="M330 60V230M90 230H250M290 230H330M330 230H450M500 230H640M450 230V400" />
                          </g>
                          <g stroke="#8FB2F5" strokeWidth="2.500" fill="none">
                            <path d="M250 230a40 40 0 0 1 40 -40V230M450 230a50 50 0 0 0 50 50V230M200 400a46 46 0 0 1 46-46V400" />
                            <path
                              d="M150 60h90M400 60h120M640 110v70M640 290v70M90 280v70M520 400h70"
                              stroke="#fff"
                              strokeWidth="11"
                            />
                          </g>
                          <text
                            x="210"
                            y="150"
                            fontFamily="Inter,sans-serif"
                            fontSize="17"
                            fontWeight="600"
                            fill="#fff"
                            textAnchor="middle"
                          >
                            {t('Office')}
                          </text>
                          <g
                            className="ph"
                            style={css(`opacity:${view.o1};transform:translate(${view.m1}px,${view.n1}px)`)}
                          >
                            <text
                              x="210"
                              y="174"
                              fontFamily="Inter,sans-serif"
                              fontSize="15"
                              fontWeight="500"
                              fill="#BFD3FA"
                              textAnchor="middle"
                            >
                              {t('240 sq ft')}
                            </text>
                          </g>
                          <text
                            x="485"
                            y="150"
                            fontFamily="Inter,sans-serif"
                            fontSize="17"
                            fontWeight="600"
                            fill="#fff"
                            textAnchor="middle"
                          >
                            {t('Meeting room')}
                          </text>
                          <g
                            className="ph"
                            style={css(`opacity:${view.o1};transform:translate(${view.m1}px,${view.n1}px)`)}
                          >
                            <text
                              x="485"
                              y="174"
                              fontFamily="Inter,sans-serif"
                              fontSize="15"
                              fontWeight="500"
                              fill="#BFD3FA"
                              textAnchor="middle"
                            >
                              {t('310 sq ft')}
                            </text>
                          </g>
                          <text
                            x="250"
                            y="320"
                            fontFamily="Inter,sans-serif"
                            fontSize="17"
                            fontWeight="600"
                            fill="#fff"
                            textAnchor="middle"
                          >
                            {t('Workshop')}
                          </text>
                          <g
                            className="ph"
                            style={css(`opacity:${view.o1};transform:translate(${view.m1}px,${view.n1}px)`)}
                          >
                            <text
                              x="250"
                              y="344"
                              fontFamily="Inter,sans-serif"
                              fontSize="15"
                              fontWeight="500"
                              fill="#BFD3FA"
                              textAnchor="middle"
                            >
                              {t('520 sq ft')}
                            </text>
                          </g>
                          <text
                            x="545"
                            y="320"
                            fontFamily="Inter,sans-serif"
                            fontSize="17"
                            fontWeight="600"
                            fill="#fff"
                            textAnchor="middle"
                          >
                            {t('Store')}
                          </text>
                          <g
                            className="ph"
                            style={css(`opacity:${view.o1};transform:translate(${view.m1}px,${view.n1}px)`)}
                          >
                            <text
                              x="545"
                              y="344"
                              fontFamily="Inter,sans-serif"
                              fontSize="15"
                              fontWeight="500"
                              fill="#BFD3FA"
                              textAnchor="middle"
                            >
                              {t('180 sq ft')}
                            </text>
                          </g>
                          <g
                            className="ph"
                            style={css(`opacity:${view.o1};transform:translate(${view.m1}px,${view.n1}px)`)}
                          >
                            <circle cx="195" cy="60" r="15" fill="#E30613" />
                            <text
                              x="195"
                              y="65"
                              fontFamily="Inter,sans-serif"
                              fontSize="14"
                              fontWeight="700"
                              fill="#fff"
                              textAnchor="middle"
                            >
                              {t('1')}
                            </text>
                            <circle cx="460" cy="60" r="15" fill="#E30613" />
                            <text
                              x="460"
                              y="65"
                              fontFamily="Inter,sans-serif"
                              fontSize="14"
                              fontWeight="700"
                              fill="#fff"
                              textAnchor="middle"
                            >
                              {t('2')}
                            </text>
                            <circle cx="640" cy="145" r="15" fill="#E30613" />
                            <text
                              x="640"
                              y="150"
                              fontFamily="Inter,sans-serif"
                              fontSize="14"
                              fontWeight="700"
                              fill="#fff"
                              textAnchor="middle"
                            >
                              {t('3')}
                            </text>
                            <circle cx="640" cy="325" r="15" fill="#E30613" />
                            <text
                              x="640"
                              y="330"
                              fontFamily="Inter,sans-serif"
                              fontSize="14"
                              fontWeight="700"
                              fill="#fff"
                              textAnchor="middle"
                            >
                              {t('4')}
                            </text>
                            <circle cx="90" cy="315" r="15" fill="#E30613" />
                            <text
                              x="90"
                              y="320"
                              fontFamily="Inter,sans-serif"
                              fontSize="14"
                              fontWeight="700"
                              fill="#fff"
                              textAnchor="middle"
                            >
                              {t('5')}
                            </text>
                            <circle cx="555" cy="400" r="15" fill="#E30613" />
                            <text
                              x="555"
                              y="405"
                              fontFamily="Inter,sans-serif"
                              fontSize="14"
                              fontWeight="700"
                              fill="#fff"
                              textAnchor="middle"
                            >
                              {t('6')}
                            </text>
                            <text
                              x="90"
                              y="440"
                              fontFamily="Inter,sans-serif"
                              fontSize="16"
                              fontWeight="600"
                              fill="#fff"
                              textAnchor="start"
                            >
                              {t('6 windows and 3 doors found')}
                            </text>
                          </g>
                          <g
                            className="ph"
                            style={css(`opacity:${view.o2};transform:translate(${view.m2}px,${view.n2}px)`)}
                          >
                            <g filter="url(#sh)">
                              <rect x="720" y="50" width="380" height="250" rx="16" fill="#fff" />
                            </g>
                            <text
                              x="748"
                              y="92"
                              fontFamily="Manrope,sans-serif"
                              fontSize="22"
                              fontWeight="800"
                              fill="#102B54"
                              textAnchor="start"
                            >
                              {t('Draft quotation')}
                            </text>
                            <text
                              x="748"
                              y="132"
                              fontFamily="Inter,sans-serif"
                              fontSize="16"
                              fontWeight="500"
                              fill="#3B4A66"
                              textAnchor="start"
                            >
                              {t('Flooring, 1,250 sq ft')}
                            </text>
                            <text
                              x="1072"
                              y="132"
                              fontFamily="Inter,sans-serif"
                              fontSize="16"
                              fontWeight="700"
                              fill="#102B54"
                              textAnchor="end"
                            >
                              {t('$9,375')}
                            </text>
                            <text
                              x="748"
                              y="164"
                              fontFamily="Inter,sans-serif"
                              fontSize="16"
                              fontWeight="500"
                              fill="#3B4A66"
                              textAnchor="start"
                            >
                              {t('Windows, 6')}
                            </text>
                            <text
                              x="1072"
                              y="164"
                              fontFamily="Inter,sans-serif"
                              fontSize="16"
                              fontWeight="700"
                              fill="#102B54"
                              textAnchor="end"
                            >
                              {t('$4,200')}
                            </text>
                            <text
                              x="748"
                              y="196"
                              fontFamily="Inter,sans-serif"
                              fontSize="16"
                              fontWeight="500"
                              fill="#3B4A66"
                              textAnchor="start"
                            >
                              {t('Doors, 3')}
                            </text>
                            <text
                              x="1072"
                              y="196"
                              fontFamily="Inter,sans-serif"
                              fontSize="16"
                              fontWeight="700"
                              fill="#102B54"
                              textAnchor="end"
                            >
                              {t('$1,350')}
                            </text>
                            <path d="M748 214H1072" stroke="#C5D5EF" strokeWidth="2" />
                            <text
                              x="748"
                              y="252"
                              fontFamily="Manrope,sans-serif"
                              fontSize="18"
                              fontWeight="800"
                              fill="#102B54"
                              textAnchor="start"
                            >
                              {t('Total before tax')}
                            </text>
                            <text
                              x="1072"
                              y="254"
                              fontFamily="Manrope,sans-serif"
                              fontSize="26"
                              fontWeight="800"
                              fill="#102B54"
                              textAnchor="end"
                            >
                              {t('$14,925')}
                            </text>
                            <text
                              x="748"
                              y="282"
                              fontFamily="Inter,sans-serif"
                              fontSize="13"
                              fontWeight="500"
                              fill="#3B4A66"
                              textAnchor="start"
                            >
                              {t('Uses your own rates. Fictional figures.')}
                            </text>
                          </g>
                          <g
                            className="ph"
                            style={css(`opacity:${view.o3};transform:translate(${view.m3}px,${view.n3}px)`)}
                          >
                            <g filter="url(#sh)">
                              <rect x="765" y="338" width="324" height="76" rx="38" fill="#fff" />
                            </g>
                            <circle cx="803" cy="376" r="24" fill="#E30613" />
                            <circle cx="803" cy="369" r="8" fill="#fff" />
                            <path d="M788 392a15 13 0 0 1 30 0" fill="#fff" />
                            <text
                              x="839"
                              y="372"
                              fontFamily="Manrope,sans-serif"
                              fontSize="17"
                              fontWeight="800"
                              fill="#102B54"
                              textAnchor="start"
                            >
                              {t('Estimator signs off')}
                            </text>
                            <text
                              x="839"
                              y="394"
                              fontFamily="Inter,sans-serif"
                              fontSize="14"
                              fontWeight="500"
                              fill="#3B4A66"
                              textAnchor="start"
                            >
                              {t('Changed one rate, then approved')}
                            </text>
                          </g>
                        </svg>
                      </div>
                    </div>
                    <p
                      aria-live="polite"
                      style={{
                        marginTop: '22px',
                        font: '600 clamp(20px,2vw,27px)/1.45 Manrope,sans-serif',
                        maxWidth: '820px',
                        minHeight: '80px',
                      }}
                    >
                      {t(view.t2)}
                    </p>
                  </div>
                </section>
                <section className="sec pearl">
                  <div className="w">
                    <h2 className="h2">{t('What could change for you')}</h2>
                    <div style={{ marginTop: '36px' }}>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))',
                          gap: '30px 40px',
                        }}
                      >
                        <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                          <h3 className="h3">{t('More quotes sent')}</h3>
                          <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                            {t('The first count is done for you.')}
                          </p>
                        </div>
                        <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                          <h3 className="h3">{t('Clear cost lines')}</h3>
                          <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                            {t('Every number can be checked.')}
                          </p>
                        </div>
                        <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                          <h3 className="h3">{t('Safer sites')}</h3>
                          <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                            {t('Missing hard hats are noticed in photos.')}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
                <section className="sec" id="book">
                  <div className="w two" style={{ alignItems: 'start' }}>
                    <div>
                      <h2 className="h2">{t('Pick a time. Leave with a first step.')}</h2>
                      <ul style={{ display: 'grid', gap: '12px', marginTop: '22px' }}>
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
                          {t('Free, 30 minutes, with a person')}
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
                          {t('Sample records only, no private data')}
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
                          {t('Yours to keep, whatever you decide')}
                        </li>
                      </ul>
                      <div style={{ marginTop: '26px' }}>
                        <details className="fq">
                          <summary>
                            {t('Can AI replace our estimator?')}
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
                              'No. It prepares the first count, so the estimator has more time for judgment.',
                            )}
                          </p>
                        </details>
                        <details className="fq">
                          <summary>
                            {t('Do we need new cameras?')}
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
                            {t('Not always. Many sites can begin with photos already being taken.')}
                          </p>
                        </details>
                      </div>
                    </div>
                    <div>
                      <MeetingPicker />
                    </div>
                  </div>
                </section>
              </div>
            ) : null}
          </PageSections>
        </main>
        <footer className="note" style={{ background: '#EFF5FF', padding: '26px 0 96px' }}>
          <div
            className="w"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '6px 24px',
              alignItems: 'center',
            }}
          >
            <span>{t('© 2026 NAIR.AI, New York. info@nair.ai')}</span>
            <span style={{ display: 'flex', gap: '22px' }}>
              <button
                type="button"
                onClick={view.lT}
                style={{ minHeight: '44px', textDecoration: 'underline' }}
              >
                {t('Terms')}
              </button>
              <button
                type="button"
                onClick={view.lP}
                style={{ minHeight: '44px', textDecoration: 'underline' }}
              >
                {t('Privacy')}
              </button>
            </span>
          </div>
        </footer>
        <div>
          <SiteOverlays page="Campaign" />
        </div>
      </div>
    );
  }
}
