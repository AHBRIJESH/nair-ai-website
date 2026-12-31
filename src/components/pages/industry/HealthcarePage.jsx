'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { calm } from '@/lib/client/motion';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const X = [
  'A patient’s form arrives before the visit. Four fields are complete and one is not.',
  'AI reads every field in seconds and points to the blank one.',
  'A polite message is written, using wording your clinic approved. It waits.',
  'A nurse checks and sends it. The visit starts on time.',
];

export default class HealthcarePage extends React.Component {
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
                <img className="fit" src={img('/assets/hero-healthcare.webp')} alt="Healthcare at work" />
                <span
                  className="hud hide-s "
                  aria-hidden="true"
                  style={{ left: '76%', top: '69%', width: '20%', height: '20%', animationDelay: '0.5s' }}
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
                  <b>{t('One field is missing')}</b>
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
                    {t('Healthcare')}
                  </p>
                  <h1 className="h1" style={{ fontSize: 'clamp(36px,4.2vw,58px)', marginTop: '10px' }}>
                    {t('Less paperwork between staff and patients')}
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
                    {t('Administrative workload, prior authorization delays and incomplete documentation.')}
                  </p>
                </div>
                <div className="rv" style={{ padding: '28px 0', borderTop: '4px solid #2563EB' }}>
                  <h2 className="h3" style={{ fontSize: '26px' }}>
                    {t('How AI can help')}
                  </h2>
                  <p className="lead" style={{ marginTop: '10px' }}>
                    {t(
                      'AI-assisted document processing, prior authorization support, patient intake and automated follow-ups.',
                    )}
                  </p>
                </div>
                <div className="rv" style={{ padding: '28px 0', borderTop: '4px solid #E30613' }}>
                  <h2 className="h3" style={{ fontSize: '26px' }}>
                    {t('What could improve')}
                  </h2>
                  <p className="lead" style={{ marginTop: '10px' }}>
                    {t('Reduced administrative workload, faster processing and improved staff productivity.')}
                  </p>
                </div>
              </div>
            </section>
            <section className="sec pearl">
              <div className="w">
                <div className="two" style={{ alignItems: 'end' }}>
                  <h2 className="h2">{t('Patient intake and prior authorization, step by step')}</h2>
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
                      {t('Intake form arrives')}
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
                      {t('AI finds a missing field')}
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
                      {t('Follow-up is drafted')}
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
                      {t('Staff approve it')}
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
                      <h3 className="h3">{t('Intake forms')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Check for gaps before the visit, not during it.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Prior authorization')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Gather the required documents and draft the request.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Appointment reminders')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Send them, and offer a new time if plans change.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Visit notes')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Turn dictated notes into a draft for the clinician to approve.')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec pearl">
              <div className="w two" style={{ alignItems: 'start' }}>
                <div>
                  <h2 className="h2">{t('Questions Healthcare teams ask')}</h2>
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
                    {t('Start with one form that is often returned incomplete.')}
                  </p>
                </div>
                <div>
                  <details className="fq" open>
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
            </section>
            <section className="sec">
              <div className="w two" style={{ alignItems: 'start' }}>
                <h2 className="h2">{t('Services that fit Healthcare')}</h2>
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
                  href={link('/industries/finance')}
                  className="zoom"
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '200px',
                    borderRadius: '28px',
                    overflow: 'hidden',
                  }}
                >
                  <img className="fit" src={img('/assets/ind-finance.webp')} alt="" />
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
                      {t('Finance')}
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
          <SiteFooter page="Healthcare" />
        </div>
      </div>
    );
  }
}
