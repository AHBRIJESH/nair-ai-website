'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { calm } from '@/lib/client/motion';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const X = [
  'A floor plan is uploaded by the site team.',
  'AI measures the rooms and counts windows and doors.',
  'A quote is drafted with your own rates, line by line.',
  'The estimator adjusts what only experience can see, then signs.',
];

export default class ConstructionPage extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { k: 0 };
  }
  sc(k) {
    if (innerWidth > 900) return;
    const e = document.querySelector('.scn');
    if (!e) return;
    let x = 0;
    if (k > 1) {
      const L = e.querySelectorAll('g.ph'),
        q = L[L.length - 1].getBoundingClientRect(),
        r = e.getBoundingClientRect();
      x =
        k === 3
          ? e.scrollLeft + q.left - r.left + q.width / 2 - r.width / 2
          : (e.scrollWidth - r.width) * 0.6;
    }
    e.scrollTo({ left: x, behavior: calm() ? 'auto' : 'smooth' });
  }
  componentDidMount() {
    if (calm()) return;
    this.ti = setInterval(() => {
      if (this.held) return;
      const k = (this.state.k + 1) % 4;
      this.setState({ k });
      this.sc(k);
    }, 3800);
  }
  componentWillUnmount() {
    clearInterval(this.ti);
  }
  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      tx: X[state.k],
      ...Object.fromEntries(
        [0, 1, 2, 3].flatMap((j) => {
          const on = j === state.k;
          return [
            [
              'g' + j,
              () => {
                this.held = true;
                update({ k: j });
                this.sc(j);
              },
            ],
            ['q' + j, on],
            ['b' + j, j <= state.k ? (j === 3 ? '#E30613' : '#102B54') : '#C5D5EF'],
            ['c' + j, on ? '#06142E' : '#52617C'],
          ];
        }),
      ),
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
      t1: state.k === 3 ? 0 : 1,
      bx: 0,
      by: state.k >= 2 ? -96 : 0,
    };
  }

  render() {
    const view = this.values();
    const { t, img, link } = contentFor(this.context);
    return (
      <div className="pg">
        <div>
          <SiteHeader active="Industries" />
        </div>
        <main>
          <PageSections>
            <section
              style={{ position: 'relative', minHeight: '760px', overflow: 'hidden', alignItems: 'flex-end' }}
            >
              <div className="par" style={{ position: 'absolute', inset: '0' }}>
                <img className="fit" src={img('/assets/ind-construction.webp')} alt="Construction at work" />
                <span
                  className="hud hide-s "
                  aria-hidden="true"
                  style={{ left: '69%', top: '46%', width: '8%', height: '15%', animationDelay: '0.5s' }}
                >
                  <svg
                    width="100%"
                    height="100%"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    fill="none"
                    stroke="#fff"
                  >
                    <path d="M2 22V2H22" />
                    <path d="M78 2H98V22" />
                    <path d="M98 78V98H78" />
                    <path d="M22 98H2V78" />
                  </svg>
                  <b>{t('Hard hat on')}</b>
                </span>
              </div>
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '0',
                  bottom: '0',
                  left: '50%',
                  width: '2px',
                  background: '#fff',
                  boxShadow: '0 0 30px 8px rgba(255,255,255,.45)',
                  animation: 'scan 9s ease-in-out infinite',
                }}
              />
              <div className="w" style={{ position: 'relative', padding: '220px 0 48px' }}>
                <div className="card" style={{ maxWidth: '640px', padding: 'clamp(26px,3.4vw,44px)' }}>
                  <p style={{ font: '600 20px/1.4 Manrope,sans-serif', color: '#C40511' }}>
                    {t('Construction')}
                  </p>
                  <h1 className="h1" style={{ fontSize: 'clamp(36px,4.2vw,58px)', marginTop: '10px' }}>
                    {t('Quotes out the door before the deadline')}
                  </h1>
                  <div className="row" style={{ marginTop: '24px' }}>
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
                  <p className="note" style={{ marginTop: '16px' }}>
                    {t('The AI label on the photo is an illustration.')}
                  </p>
                </div>
              </div>
            </section>
            <section className="sec">
              <div
                className="w"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))',
                  gap: '40px',
                }}
              >
                <div className="rv" style={{ padding: '28px 0', borderTop: '4px solid #102B54' }}>
                  <h2 className="h3" style={{ fontSize: '26px' }}>
                    {t('The challenge')}
                  </h2>
                  <p className="lead" style={{ marginTop: '10px' }}>
                    {t(
                      'Time-consuming estimation, quotation preparation, project documentation and site monitoring.',
                    )}
                  </p>
                </div>
                <div className="rv" style={{ padding: '28px 0', borderTop: '4px solid #2563EB' }}>
                  <h2 className="h3" style={{ fontSize: '26px' }}>
                    {t('How AI can help')}
                  </h2>
                  <p className="lead" style={{ marginTop: '10px' }}>
                    {t(
                      'AI-assisted estimation, document intelligence, quotation automation and computer vision for safety.',
                    )}
                  </p>
                </div>
                <div className="rv" style={{ padding: '28px 0', borderTop: '4px solid #E30613' }}>
                  <h2 className="h3" style={{ fontSize: '26px' }}>
                    {t('What could improve')}
                  </h2>
                  <p className="lead" style={{ marginTop: '10px' }}>
                    {t(
                      'Faster quotation preparation, improved cost visibility and enhanced safety oversight.',
                    )}
                  </p>
                </div>
              </div>
            </section>
            <section className="sec pearl">
              <div className="w">
                <div className="two" style={{ alignItems: 'end' }}>
                  <h2 className="h2">{t('Estimation and quotation management, step by step')}</h2>
                  <p className="lead" style={{ maxWidth: '460px' }}>
                    {t('An illustrative example. The last step always belongs to a person.')}
                  </p>
                </div>
                <div style={{ marginTop: '36px' }}>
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
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4,minmax(0,1fr))',
                    gap: '6px',
                    marginTop: '26px',
                  }}
                  className="steps4"
                >
                  <button
                    type="button"
                    onClick={view.g0}
                    aria-pressed={view.q0}
                    style={css(
                      `padding:16px 4px 6px 0;border-top:5px solid ${view.b0};color:${view.c0};transition:all .4s`,
                    )}
                  >
                    <b style={{ font: '700 clamp(15px,1.5vw,19px)/1.3 Manrope,sans-serif' }}>
                      {t('Plans are uploaded')}
                    </b>
                  </button>
                  <button
                    type="button"
                    onClick={view.g1}
                    aria-pressed={view.q1}
                    style={css(
                      `padding:16px 4px 6px 0;border-top:5px solid ${view.b1};color:${view.c1};transition:all .4s`,
                    )}
                  >
                    <b style={{ font: '700 clamp(15px,1.5vw,19px)/1.3 Manrope,sans-serif' }}>
                      {t('AI lists quantities')}
                    </b>
                  </button>
                  <button
                    type="button"
                    onClick={view.g2}
                    aria-pressed={view.q2}
                    style={css(
                      `padding:16px 4px 6px 0;border-top:5px solid ${view.b2};color:${view.c2};transition:all .4s`,
                    )}
                  >
                    <b style={{ font: '700 clamp(15px,1.5vw,19px)/1.3 Manrope,sans-serif' }}>
                      {t('Quote is drafted')}
                    </b>
                  </button>
                  <button
                    type="button"
                    onClick={view.g3}
                    aria-pressed={view.q3}
                    style={css(
                      `padding:16px 4px 6px 0;border-top:5px solid ${view.b3};color:${view.c3};transition:all .4s`,
                    )}
                  >
                    <b style={{ font: '700 clamp(15px,1.5vw,19px)/1.3 Manrope,sans-serif' }}>
                      {t('Estimator signs off')}
                    </b>
                  </button>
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
                  {t(view.tx)}
                </p>
                <p className="note" style={{ marginTop: '14px' }}>
                  {t(
                    'These examples illustrate how AI can be applied to common challenges. Actual results depend on requirements, data quality, existing systems and scope.',
                  )}
                </p>
              </div>
            </section>
            <section className="sec">
              <div className="w">
                <h2 className="h2">{t('Four places AI can help')}</h2>
                <div style={{ marginTop: '38px' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))',
                      gap: '30px 40px',
                    }}
                  >
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Quantity lists')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Read plans and prepare a first count for the estimator.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Quotations')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Draft quotes using your own rates and terms.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Site safety')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Notice missing hard hats and vests in site photos.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Project documents')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Find the latest drawing, permit or change order quickly.')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec pearl">
              <div className="w two" style={{ alignItems: 'start' }}>
                <div>
                  <h2 className="h2">{t('Questions Construction teams ask')}</h2>
                  <p
                    style={{
                      marginTop: '22px',
                      padding: '20px 22px',
                      background: '#fff',
                      borderRadius: '18px',
                      font: '600 19px/1.45 Manrope,sans-serif',
                    }}
                  >
                    <span style={{ color: '#C40511' }}>{t('A good first step.')}</span>{' '}
                    {t('Start with one kind of quote you prepare every week.')}
                  </p>
                </div>
                <div>
                  <details className="fq" open>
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
                      {t('No. It prepares the first count, so the estimator has more time for judgment.')}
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
            </section>
            <section className="sec">
              <div className="w two" style={{ alignItems: 'start' }}>
                <h2 className="h2">{t('Services that fit Construction')}</h2>
                <div>
                  <a
                    href={link('/services/custom-ai')}
                    className="rv"
                    style={{ display: 'block', padding: '20px 0', borderBottom: '1px solid #C5D5EF' }}
                  >
                    <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                      {t('Custom AI Solutions')}
                    </b>
                    <span style={{ display: 'block', color: '#3B4A66', marginTop: '4px' }}>
                      {t('Build intelligent tools for your business.')}
                    </span>
                  </a>
                  <a
                    href={link('/services/agents')}
                    className="rv"
                    style={{ display: 'block', padding: '20px 0', borderBottom: '1px solid #C5D5EF' }}
                  >
                    <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                      {t('AI Agents & Automation')}
                    </b>
                    <span style={{ display: 'block', color: '#3B4A66', marginTop: '4px' }}>
                      {t('Automate repetitive tasks and workflows.')}
                    </span>
                  </a>
                  <a
                    href={link('/services/governance')}
                    className="rv"
                    style={{ display: 'block', padding: '20px 0', borderBottom: '1px solid #C5D5EF' }}
                  >
                    <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                      {t('AI Governance & Security')}
                    </b>
                    <span style={{ display: 'block', color: '#3B4A66', marginTop: '4px' }}>
                      {t('Protect your data and manage AI responsibly.')}
                    </span>
                  </a>
                </div>
              </div>
            </section>
            <section>
              <div className="w">
                <a
                  href={link('/industries/retail')}
                  className="zoom"
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '200px',
                    borderRadius: '28px',
                    overflow: 'hidden',
                  }}
                >
                  <img className="fit" src={img('/assets/ind-retail.webp')} alt="" />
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
                    }}
                  >
                    <span className="note">{t('Next industry')}</span>
                    <b style={{ display: 'block', font: '800 clamp(24px,3vw,40px)/1.15 Manrope,sans-serif' }}>
                      {t('Retail')}
                    </b>
                  </span>
                </a>
              </div>
            </section>
            <div style={{ height: '70px' }} />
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
                  <h2 className="h2">{t('Imagine what AI could do for your business')}</h2>
                  <p className="lead" style={{ margin: '18px 0 28px' }}>
                    {t(
                      'Tell us about your business challenges, and let us explore how a customized AI solution could help.',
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
          <SiteFooter page="Construction" />
        </div>
      </div>
    );
  }
}
