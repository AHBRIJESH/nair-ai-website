'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { calm } from '@/lib/client/motion';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const X = [
  'Stock levels update from your sales system.',
  'AI compares them with expected demand for the coming week.',
  'Umbrellas will run short. A reorder is suggested, with the reason.',
  'The buyer changes the number and confirms. The shelf is full on Monday.',
];

export default class RetailPage extends React.Component {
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
                <img className="fit" src={img('/assets/ind-retail.webp')} alt="Retail at work" />
                <span
                  className="hud hide-s "
                  aria-hidden="true"
                  style={{ left: '51.5%', top: '76%', width: '26%', height: '20%', animationDelay: '0.5s' }}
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
                  <b>{t('Reorder suggested')}</b>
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
                  <p style={{ font: '600 20px/1.4 Manrope,sans-serif', color: '#C40511' }}>{t('Retail')}</p>
                  <h1 className="h1" style={{ fontSize: 'clamp(36px,4.2vw,58px)', marginTop: '10px' }}>
                    {t('The right stock, on the right shelf')}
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
                    {t('Inventory imbalances, unpredictable demand and delayed customer responses.')}
                  </p>
                </div>
                <div className="rv" style={{ padding: '28px 0', borderTop: '4px solid #2563EB' }}>
                  <h2 className="h3" style={{ fontSize: '26px' }}>
                    {t('How AI can help')}
                  </h2>
                  <p className="lead" style={{ marginTop: '10px' }}>
                    {t('Demand forecasting, inventory optimization and AI-powered customer service agents.')}
                  </p>
                </div>
                <div className="rv" style={{ padding: '28px 0', borderTop: '4px solid #E30613' }}>
                  <h2 className="h3" style={{ fontSize: '26px' }}>
                    {t('What could improve')}
                  </h2>
                  <p className="lead" style={{ marginTop: '10px' }}>
                    {t('Improved inventory management, customer engagement and operational efficiency.')}
                  </p>
                </div>
              </div>
            </section>
            <section className="sec pearl">
              <div className="w">
                <div className="two" style={{ alignItems: 'end' }}>
                  <h2 className="h2">{t('Demand forecasting and inventory, step by step')}</h2>
                  <p className="lead" style={{ maxWidth: '460px' }}>
                    {t('An illustrative example. The last step always belongs to a person.')}
                  </p>
                </div>
                <div style={{ marginTop: '36px' }}>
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
                      <rect x="110" y="280.8" width="96" height="95.19999999999999" rx="10" fill="#F6B9BD" />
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
                      {t('Sales data updates')}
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
                      {t('AI forecasts demand')}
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
                      {t('Reorder is suggested')}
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
                      {t('Buyer confirms')}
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
                      <h3 className="h3">{t('Demand forecasts')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Estimate what will sell, by product and by store.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Stock alerts')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Warn early when an item is running low, or not moving.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Customer questions')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Answer on orders, sizes and returns at any hour.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Product descriptions')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Draft clear copy in your own tone.')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec pearl">
              <div className="w two" style={{ alignItems: 'start' }}>
                <div>
                  <h2 className="h2">{t('Questions Retail teams ask')}</h2>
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
                    {t('Start with your twenty best-selling items.')}
                  </p>
                </div>
                <div>
                  <details className="fq" open>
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
                      {t('Only if you ask for that. Most teams begin with suggestions a buyer confirms.')}
                    </p>
                  </details>
                </div>
              </div>
            </section>
            <section className="sec">
              <div className="w two" style={{ alignItems: 'start' }}>
                <h2 className="h2">{t('Services that fit Retail')}</h2>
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
                  href={link('/industries/real-estate')}
                  className="zoom"
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '200px',
                    borderRadius: '28px',
                    overflow: 'hidden',
                  }}
                >
                  <img className="fit" src={img('/assets/ind-real-estate.webp')} alt="" />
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
                      {t('Real Estate')}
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
          <SiteFooter page="Retail" />
        </div>
      </div>
    );
  }
}
