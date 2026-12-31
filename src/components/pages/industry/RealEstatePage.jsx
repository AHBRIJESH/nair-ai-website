'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { calm } from '@/lib/client/motion';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const X = [
  'A buyer asks a question late at night.',
  'The assistant answers from the listing and notes what they need.',
  'A free viewing time is offered from the agent’s calendar.',
  'The agent confirms in the morning. The lead is already warm.',
];

export default class RealEstatePage extends React.Component {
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
                <img className="fit" src={img('/assets/ind-real-estate.webp')} alt="Real Estate at work" />
                <span
                  className="hud hide-s "
                  aria-hidden="true"
                  style={{ left: '52%', top: '44%', width: '30%', height: '30%', animationDelay: '0.5s' }}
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
                  <b>{t('Three homes match')}</b>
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
                    {t('Real Estate')}
                  </p>
                  <h1 className="h1" style={{ fontSize: 'clamp(36px,4.2vw,58px)', marginTop: '10px' }}>
                    {t('Every enquiry answered while it is warm')}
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
                    {t('Delayed lead responses, repetitive property enquiries and extensive paperwork.')}
                  </p>
                </div>
                <div className="rv" style={{ padding: '28px 0', borderTop: '4px solid #2563EB' }}>
                  <h2 className="h3" style={{ fontSize: '26px' }}>
                    {t('How AI can help')}
                  </h2>
                  <p className="lead" style={{ marginTop: '10px' }}>
                    {t(
                      'AI virtual assistants, lead qualification, automated follow-ups and document analysis.',
                    )}
                  </p>
                </div>
                <div className="rv" style={{ padding: '28px 0', borderTop: '4px solid #E30613' }}>
                  <h2 className="h3" style={{ fontSize: '26px' }}>
                    {t('What could improve')}
                  </h2>
                  <p className="lead" style={{ marginTop: '10px' }}>
                    {t('Faster lead engagement, improved sales productivity and streamlined transactions.')}
                  </p>
                </div>
              </div>
            </section>
            <section className="sec pearl">
              <div className="w">
                <div className="two" style={{ alignItems: 'end' }}>
                  <h2 className="h2">{t('Lead management, step by step')}</h2>
                  <p className="lead" style={{ maxWidth: '460px' }}>
                    {t('An illustrative example. The last step always belongs to a person.')}
                  </p>
                </div>
                <div style={{ marginTop: '36px' }}>
                  <div className="scn" style={{ background: '#0A1D3E' }}>
                    <svg
                      viewBox="0 0 1200 480"
                      width="100%"
                      role="img"
                      aria-label="A buyer asks a question late at night. The assistant answers from the listing and notes what they need. A free viewing time is offered from the agent’s calendar. The agent confirms in the morning. The lead is already warm."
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
                      <circle cx="503" cy="91" r="1" fill="#fff" opacity=".7" />
                      <circle cx="831" cy="136" r="1" fill="#fff" opacity=".7" />
                      <circle cx="204" cy="31" r="1" fill="#fff" opacity=".7" />
                      <circle cx="842" cy="154" r="1.5" fill="#fff" opacity=".7" />
                      <circle cx="140" cy="70" r="2" fill="#fff" opacity=".7" />
                      <circle cx="1119" cy="106" r="1.5" fill="#fff" opacity=".7" />
                      <circle cx="373" cy="41" r="1.5" fill="#fff" opacity=".7" />
                      <circle cx="459" cy="20" r="2" fill="#fff" opacity=".7" />
                      <circle cx="553" cy="83" r="1" fill="#fff" opacity=".7" />
                      <circle cx="357" cy="93" r="1.5" fill="#fff" opacity=".7" />
                      <circle cx="782" cy="36" r="2" fill="#fff" opacity=".7" />
                      <circle cx="711" cy="185" r="1.5" fill="#fff" opacity=".7" />
                      <circle cx="1056" cy="77" r="1" fill="#fff" opacity=".7" />
                      <circle cx="526" cy="135" r="1.5" fill="#fff" opacity=".7" />
                      <circle cx="202" cy="154" r="1.5" fill="#fff" opacity=".7" />
                      <circle cx="34" cy="88" r="2" fill="#fff" opacity=".7" />
                      <circle cx="658" cy="144" r="1" fill="#fff" opacity=".7" />
                      <circle cx="867" cy="122" r="2" fill="#fff" opacity=".7" />
                      <circle cx="610" cy="124" r="1.5" fill="#fff" opacity=".7" />
                      <circle cx="350" cy="73" r="1.5" fill="#fff" opacity=".7" />
                      <circle cx="551" cy="25" r="1" fill="#fff" opacity=".7" />
                      <circle cx="114" cy="132" r="2" fill="#fff" opacity=".7" />
                      <circle cx="594" cy="146" r="2" fill="#fff" opacity=".7" />
                      <circle cx="985" cy="193" r="1.5" fill="#fff" opacity=".7" />
                      <circle cx="317" cy="186" r="1" fill="#fff" opacity=".7" />
                      <circle cx="156" cy="119" r="1" fill="#fff" opacity=".7" />
                      <circle cx="923" cy="84" r="1" fill="#fff" opacity=".7" />
                      <circle cx="748" cy="125" r="2" fill="#fff" opacity=".7" />
                      <circle cx="676" cy="176" r="2" fill="#fff" opacity=".7" />
                      <circle cx="426" cy="96" r="1" fill="#fff" opacity=".7" />
                      <circle cx="146" cy="195" r="1" fill="#fff" opacity=".7" />
                      <circle cx="588" cy="163" r="2" fill="#fff" opacity=".7" />
                      <circle cx="506" cy="45" r="1.5" fill="#fff" opacity=".7" />
                      <circle cx="383" cy="88" r="1.5" fill="#fff" opacity=".7" />
                      <circle cx="72" cy="24" r="1.5" fill="#fff" opacity=".7" />
                      <circle cx="189" cy="87" r="2" fill="#fff" opacity=".7" />
                      <circle cx="689" cy="18" r="1.5" fill="#fff" opacity=".7" />
                      <circle cx="611" cy="96" r="1" fill="#fff" opacity=".7" />
                      <circle cx="860" cy="172" r="2" fill="#fff" opacity=".7" />
                      <circle cx="179" cy="89" r="2" fill="#fff" opacity=".7" />
                      <circle cx="412" cy="127" r="1.5" fill="#fff" opacity=".7" />
                      <circle cx="299" cy="78" r="1.5" fill="#fff" opacity=".7" />
                      <circle cx="345" cy="98" r="2" fill="#fff" opacity=".7" />
                      <circle cx="39" cy="107" r="1" fill="#fff" opacity=".7" />
                      <circle cx="951" cy="57" r="1.5" fill="#fff" opacity=".7" />
                      <circle cx="762" cy="88" r="2" fill="#fff" opacity=".7" />
                      <circle cx="218" cy="126" r="1" fill="#fff" opacity=".7" />
                      <circle cx="888" cy="67" r="1" fill="#fff" opacity=".7" />
                      <circle cx="141" cy="29" r="1" fill="#fff" opacity=".7" />
                      <circle cx="365" cy="166" r="2" fill="#fff" opacity=".7" />
                      <circle cx="1090" cy="80" r="34" fill="#F4F8FF" />
                      <clipPath id="aptc">
                        <rect x="90" y="40" width="315" height="420" rx="14" />
                      </clipPath>
                      <image
                        href="/assets/apt-night.webp"
                        x="90"
                        y="40"
                        width="315"
                        height="420"
                        clipPath="url(#aptc)"
                      />
                      <g
                        className="ph"
                        style={css(`opacity:${view.o3};transform:translate(${view.m3}px,${view.n3}px)`)}
                      >
                        <path
                          d="M170 296.100L195.700 308.700L191.600 340.700L167.200 326.600Z"
                          fill="#FFD27A"
                          stroke="#E30613"
                          strokeWidth="3"
                        />
                        <circle className="halo" cx="181" cy="318" r="34" fill="#E30613" opacity=".35" />
                      </g>
                      <text
                        x="470"
                        y="70"
                        fontFamily="Inter,sans-serif"
                        fontSize="15"
                        fontWeight="600"
                        fill="#BFD3FA"
                        textAnchor="start"
                      >
                        {t('11:48 PM')}
                      </text>
                      <rect x="470" y="86" width="330" height="54" rx="18" fill="#fff" />
                      <text
                        x="492"
                        y="118"
                        fontFamily="Inter,sans-serif"
                        fontSize="16"
                        fontWeight="500"
                        fill="#102B54"
                        textAnchor="start"
                      >
                        {t('Is the two-bedroom still free?')}
                      </text>
                      <g
                        className="ph"
                        style={css(`opacity:${view.o1};transform:translate(${view.m1}px,${view.n1}px)`)}
                      >
                        <rect x="560" y="160" width="390" height="78" rx="18" fill="#2563EB" />
                        <text
                          x="582"
                          y="192"
                          fontFamily="Inter,sans-serif"
                          fontSize="16"
                          fontWeight="500"
                          fill="#fff"
                          textAnchor="start"
                        >
                          {t('Yes, it is. I am the AI assistant.')}
                        </text>
                        <text
                          x="582"
                          y="216"
                          fontFamily="Inter,sans-serif"
                          fontSize="16"
                          fontWeight="500"
                          fill="#fff"
                          textAnchor="start"
                        >
                          {t('When would you like to move in?')}
                        </text>
                        <text
                          x="560"
                          y="264"
                          fontFamily="Inter,sans-serif"
                          fontSize="15"
                          fontWeight="600"
                          fill="#BFD3FA"
                          textAnchor="start"
                        >
                          {t('Needs: 2 bedrooms, June, parking')}
                        </text>
                      </g>
                      <g
                        className="ph"
                        style={css(`opacity:${view.o2};transform:translate(${view.m2}px,${view.n2}px)`)}
                      >
                        <g>
                          <rect x="470" y="288" width="250" height="130" rx="16" fill="#fff" />
                        </g>
                        <text
                          x="494"
                          y="326"
                          fontFamily="Manrope,sans-serif"
                          fontSize="21"
                          fontWeight="800"
                          fill="#102B54"
                          textAnchor="start"
                        >
                          {t('Saturday, 10:00')}
                        </text>
                        <text
                          x="494"
                          y="354"
                          fontFamily="Inter,sans-serif"
                          fontSize="15"
                          fontWeight="500"
                          fill="#3B4A66"
                          textAnchor="start"
                        >
                          {t('Viewing proposed')}
                        </text>
                        <rect x="494" y="370" width="120" height="30" rx="8" fill="#EFF5FF" />
                        <text
                          x="554"
                          y="390"
                          fontFamily="Inter,sans-serif"
                          fontSize="14"
                          fontWeight="600"
                          fill="#102B54"
                          textAnchor="middle"
                        >
                          {t('Unit 3C')}
                        </text>
                      </g>
                      <g
                        className="ph"
                        style={css(`opacity:${view.o3};transform:translate(${view.m3}px,${view.n3}px)`)}
                      >
                        <g filter="url(#sh)">
                          <rect x="760" y="318" width="311" height="76" rx="38" fill="#fff" />
                        </g>
                        <circle cx="798" cy="356" r="24" fill="#E30613" />
                        <circle cx="798" cy="349" r="8" fill="#fff" />
                        <path d="M783 372a15 13 0 0 1 30 0" fill="#fff" />
                        <text
                          x="834"
                          y="352"
                          fontFamily="Manrope,sans-serif"
                          fontSize="17"
                          fontWeight="800"
                          fill="#102B54"
                          textAnchor="start"
                        >
                          {t('Agent confirms at 8:05')}
                        </text>
                        <text
                          x="834"
                          y="374"
                          fontFamily="Inter,sans-serif"
                          fontSize="14"
                          fontWeight="500"
                          fill="#3B4A66"
                          textAnchor="start"
                        >
                          {t('The buyer already has a time')}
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
                      {t('Buyer asks at night')}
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
                      {t('AI answers and qualifies')}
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
                      {t('Viewing is proposed')}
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
                      {t('Agent confirms')}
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
                      <h3 className="h3">{t('New enquiries')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Reply in minutes, day or night, and note what the buyer needs.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Viewings')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Offer times, confirm them and send reminders.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Listings')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Draft descriptions from your photos and facts.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Paperwork')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Check that contracts and forms are complete.')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec pearl">
              <div className="w two" style={{ alignItems: 'start' }}>
                <div>
                  <h2 className="h2">{t('Questions Real Estate teams ask')}</h2>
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
                    {t('Start with enquiries that arrive after six in the evening.')}
                  </p>
                </div>
                <div>
                  <details className="fq" open>
                    <summary>
                      {t('Will buyers know they are talking to AI?')}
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
                      {t('Yes. We recommend saying so clearly, with an easy way to reach an agent.')}
                    </p>
                  </details>
                  <details className="fq">
                    <summary>
                      {t('How is fair housing handled?')}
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
                      {t('Replies use approved wording, and your team reviews the rules before launch.')}
                    </p>
                  </details>
                </div>
              </div>
            </section>
            <section className="sec">
              <div className="w two" style={{ alignItems: 'start' }}>
                <h2 className="h2">{t('Services that fit Real Estate')}</h2>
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
                  href={link('/industries/manufacturing')}
                  className="zoom"
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '200px',
                    borderRadius: '28px',
                    overflow: 'hidden',
                  }}
                >
                  <img className="fit" src={img('/assets/ind-manufacturing.webp')} alt="" />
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
                      {t('Manufacturing')}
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
          <SiteFooter page="Real Estate" />
        </div>
      </div>
    );
  }
}
