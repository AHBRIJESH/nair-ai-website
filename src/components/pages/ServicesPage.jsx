'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import BrandLogo from '@/components/layout/BrandLogo';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

export default class ServicesPage extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { k: 0 };
  }
  componentDidMount() {
    const c = document.querySelector('.crs');
    if (c) c.scrollLeft = (c.scrollWidth - c.clientWidth) / 2;
  }
  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      bot: () => dispatchEvent(new CustomEvent('nair', { detail: 'voice' })),
      ...Object.fromEntries(
        [0, 1, 2, 3, 4].flatMap((k) => {
          const on = k === state.k;
          return [
            ['l' + k, on ? 452 : 380],
            ['c' + k, on ? '#E30613' : '#102B54'],
            ['b' + k, 'pill' + (on ? ' on' : '')],
            ['g' + k, () => update({ k })],
            ['q' + k, on],
          ];
        }),
      ),
    };
  }

  render() {
    const view = this.values();
    const { t, img, link } = contentFor(this.context);
    return (
      <div className="pg">
        <div>
          <SiteHeader active="Services" />
        </div>
        <main>
          <PageSections>
            <section
              className="top pearl"
              style={{ paddingBottom: '0', textAlign: 'center', overflow: 'hidden' }}
            >
              <div className="w">
                <h1 className="h1">{t('One crown, five rays of help')}</h1>
                <p className="lead" style={{ maxWidth: '620px', margin: '18px auto 0' }}>
                  {t(
                    'Every service answers a different business question. Touch a ray to see which one is yours.',
                  )}
                </p>
              </div>
              <div className="scr crs">
                <div
                  style={{
                    position: 'relative',
                    width: 'min(1200px,100%)',
                    minWidth: '720px',
                    margin: '34px auto 0',
                    aspectRatio: '1200/620',
                  }}
                >
                  <svg width="100%" height="100%" viewBox="0 0 1200 620" aria-hidden="true">
                    <g transform="translate(600 560) rotate(-64)">
                      <path
                        d={`M-46 -170L46 -170L0 -${view.l0}Z`}
                        fill={view.c0}
                        style={{ transition: 'fill .3s' }}
                      />
                    </g>
                    <g transform="translate(600 560) rotate(-32)">
                      <path
                        d={`M-46 -170L46 -170L0 -${view.l1}Z`}
                        fill={view.c1}
                        style={{ transition: 'fill .3s' }}
                      />
                    </g>
                    <g transform="translate(600 560) rotate(0)">
                      <path
                        d={`M-46 -170L46 -170L0 -${view.l2}Z`}
                        fill={view.c2}
                        style={{ transition: 'fill .3s' }}
                      />
                    </g>
                    <g transform="translate(600 560) rotate(32)">
                      <path
                        d={`M-46 -170L46 -170L0 -${view.l3}Z`}
                        fill={view.c3}
                        style={{ transition: 'fill .3s' }}
                      />
                    </g>
                    <g transform="translate(600 560) rotate(64)">
                      <path
                        d={`M-46 -170L46 -170L0 -${view.l4}Z`}
                        fill={view.c4}
                        style={{ transition: 'fill .3s' }}
                      />
                    </g>
                    <path
                      d="M420 620V560A180 180 0 0 1 780 560V620Z"
                      fill="#fff"
                      stroke="#102B54"
                      strokeWidth="3"
                    />
                    <path
                      d="M446 620V560A154 154 0 0 1 754 560V620Z"
                      fill="none"
                      stroke="#C5D5EF"
                      strokeWidth="2"
                      strokeDasharray="3 9"
                    />
                    <defs>
                      <linearGradient id="nh" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#fff" />
                        <stop offset="1" stopColor="#D3E1F9" />
                      </linearGradient>
                      <linearGradient id="nb" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#1B4496" />
                        <stop offset="1" stopColor="#0A2152" />
                      </linearGradient>
                      <linearGradient id="nf" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#E4EDFF" />
                        <stop offset="1" stopColor="#F6F9FF" />
                      </linearGradient>
                    </defs>
                    <g transform="translate(600 480) scale(.94)">
                      <g className="bot">
                        <path d="M-48 60C-48 44 -28 31 0 31S48 44 48 60Z" fill="url(#nb)" />
                        <path d="M-15 34L0 50L15 34L9 31H-9Z" fill="#fff" />
                        <path d="M0 42L5 51L0 66L-5 51Z" fill="#E30613" />
                        <g className="bhd">
                          <path
                            d="M-5 0L5 0L0 -19Z"
                            transform="translate(-33 -37) rotate(-38)"
                            fill="#0D2A6B"
                          />
                          <path
                            d="M-5 0L5 0L0 -19Z"
                            transform="translate(-17 -43) rotate(-18)"
                            fill="#0D2A6B"
                          />
                          <path d="M-5 0L5 0L0 -22Z" transform="translate(0 -45) rotate(0)" fill="#E30613" />
                          <path
                            d="M-5 0L5 0L0 -19Z"
                            transform="translate(17 -43) rotate(18)"
                            fill="#0D2A6B"
                          />
                          <path
                            d="M-5 0L5 0L0 -19Z"
                            transform="translate(33 -37) rotate(38)"
                            fill="#0D2A6B"
                          />
                          <path
                            d="M-55 -2C-55 -66 55 -66 55 -2"
                            fill="none"
                            stroke="#0D2A6B"
                            strokeWidth="5"
                          />
                          <rect
                            x="-53"
                            y="-45"
                            width="106"
                            height="80"
                            rx="36"
                            fill="url(#nh)"
                            stroke="#0D2A6B"
                            strokeWidth="4.500"
                          />
                          <path
                            d="M-34 -36Q0 -46 34 -36"
                            fill="none"
                            stroke="#fff"
                            strokeWidth="4"
                            strokeLinecap="round"
                          />
                          <rect x="-40" y="-29" width="80" height="50" rx="24" fill="url(#nf)" />
                          <g className="eyo">
                            <ellipse cx="-17" cy="-8" rx="7.500" ry="10" fill="#06142E" />
                            <circle cx="-14.300" cy="-12.500" r="2.700" fill="#fff" />
                            <circle cx="-19.500" cy="-4.500" r="1.300" fill="#fff" />
                          </g>
                          <path
                            className="eyw"
                            d="M-26 -5Q-17 -15 -8 -5"
                            fill="none"
                            stroke="#06142E"
                            strokeWidth="4.500"
                            strokeLinecap="round"
                          />
                          <ellipse cx="17" cy="-8" rx="7.500" ry="10" fill="#06142E" />
                          <circle cx="19.700" cy="-12.500" r="2.700" fill="#fff" />
                          <circle cx="14.500" cy="-4.500" r="1.300" fill="#fff" />
                          <path
                            className="nms"
                            d="M-8 7Q0 14.500 8 7"
                            fill="none"
                            stroke="#06142E"
                            strokeWidth="3.500"
                            strokeLinecap="round"
                          />
                          <ellipse cx="-30" cy="6" rx="5.500" ry="3.300" fill="#FFB3B9" />
                          <ellipse cx="30" cy="6" rx="5.500" ry="3.300" fill="#FFB3B9" />
                          <rect x="-63" y="-17" width="15" height="29" rx="7.500" fill="url(#nb)" />
                          <rect x="48" y="-17" width="15" height="29" rx="7.500" fill="url(#nb)" />
                          <path
                            d="M-56 11C-55 28 -40 33 -24 32"
                            fill="none"
                            stroke="#0D2A6B"
                            strokeWidth="3.500"
                            strokeLinecap="round"
                          />
                          <circle cx="-22" cy="32" r="5" fill="#E30613" />
                        </g>
                      </g>
                    </g>
                  </svg>
                  <button
                    type="button"
                    className="botb"
                    aria-label="Talk live with Nair, the AI assistant"
                    onClick={view.bot}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      left: '50%',
                      bottom: '5%',
                      transform: 'translateX(-50%)',
                      width: '15.8%',
                    }}
                  >
                    <BrandLogo width="100%" />
                  </div>
                  <button
                    type="button"
                    className={view.b0}
                    onClick={view.g0}
                    onMouseEnter={view.g0}
                    aria-pressed={view.q0}
                    style={{
                      position: 'absolute',
                      left: '14.2%',
                      top: '57.5%',
                      transform: 'translate(-50%,-50%)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {t('Consulting')}
                  </button>
                  <button
                    type="button"
                    className={view.b1}
                    onClick={view.g1}
                    onMouseEnter={view.g1}
                    aria-pressed={view.q1}
                    style={{
                      position: 'absolute',
                      left: '28.9%',
                      top: '25.9%',
                      transform: 'translate(-50%,-50%)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {t('Custom AI')}
                  </button>
                  <button
                    type="button"
                    className={view.b2}
                    onClick={view.g2}
                    onMouseEnter={view.g2}
                    aria-pressed={view.q2}
                    style={{
                      position: 'absolute',
                      left: '50.0%',
                      top: '14.2%',
                      transform: 'translate(-50%,-50%)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {t('Agents')}
                  </button>
                  <button
                    type="button"
                    className={view.b3}
                    onClick={view.g3}
                    onMouseEnter={view.g3}
                    aria-pressed={view.q3}
                    style={{
                      position: 'absolute',
                      left: '71.1%',
                      top: '25.9%',
                      transform: 'translate(-50%,-50%)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {t('Governance')}
                  </button>
                  <button
                    type="button"
                    className={view.b4}
                    onClick={view.g4}
                    onMouseEnter={view.g4}
                    aria-pressed={view.q4}
                    style={{
                      position: 'absolute',
                      left: '85.8%',
                      top: '57.5%',
                      transform: 'translate(-50%,-50%)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {t('Training')}
                  </button>
                </div>
              </div>
            </section>
            <section className="sec">
              <div className="w">
                {view.q0 ? (
                  <div className="two fade" style={{ gap: '50px' }}>
                    <div className="zoom" style={{ height: '420px', borderRadius: '28px' }}>
                      <img className="fit" src={img('/assets/svc-strategy.webp')} alt="" />
                    </div>
                    <div>
                      <p style={{ font: '600 20px/1.4 Manrope,sans-serif', color: '#C40511' }}>
                        {t('Where should we start with AI?')}
                      </p>
                      <h2 className="h2" style={{ marginTop: '10px' }}>
                        {t('AI Consulting & Strategy')}
                      </h2>
                      <p className="lead" style={{ margin: '16px 0 22px' }}>
                        {t(
                          'Turn your business challenges into a practical AI strategy aligned with your goals, budget and operational priorities.',
                        )}
                      </p>
                      <div className="row">
                        <a className="btn red" href={link('/services/consulting')}>
                          {t('Open AI Consulting & Strategy')}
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
                ) : null}
                {view.q1 ? (
                  <div className="two fade" style={{ gap: '50px' }}>
                    <div className="zoom" style={{ height: '420px', borderRadius: '28px' }}>
                      <img className="fit" src={img('/assets/svc-custom.webp')} alt="" />
                    </div>
                    <div>
                      <p style={{ font: '600 20px/1.4 Manrope,sans-serif', color: '#C40511' }}>
                        {t('What intelligent applications can you build for our business?')}
                      </p>
                      <h2 className="h2" style={{ marginTop: '10px' }}>
                        {t('Custom AI Solutions')}
                      </h2>
                      <p className="lead" style={{ margin: '16px 0 22px' }}>
                        {t(
                          'Transform your business information, processes and ideas into intelligent applications designed around your unique requirements.',
                        )}
                      </p>
                      <div className="row">
                        <a className="btn red" href={link('/services/custom-ai')}>
                          {t('Open Custom AI Solutions')}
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
                ) : null}
                {view.q2 ? (
                  <div className="two fade" style={{ gap: '50px' }}>
                    <div className="zoom" style={{ height: '420px', borderRadius: '28px' }}>
                      <img className="fit" src={img('/assets/svc-agents.webp')} alt="" />
                    </div>
                    <div>
                      <p style={{ font: '600 20px/1.4 Manrope,sans-serif', color: '#C40511' }}>
                        {t('Which tasks and workflows can AI handle for us?')}
                      </p>
                      <h2 className="h2" style={{ marginTop: '10px' }}>
                        {t('AI Agents & Automation')}
                      </h2>
                      <p className="lead" style={{ margin: '16px 0 22px' }}>
                        {t(
                          'Let intelligent AI agents handle repetitive tasks, coordinate workflows and support your business around the clock while your team focuses on higher-value work.',
                        )}
                      </p>
                      <div className="row">
                        <a className="btn red" href={link('/services/agents')}>
                          {t('Open AI Agents & Automation')}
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
                ) : null}
                {view.q3 ? (
                  <div className="two fade" style={{ gap: '50px' }}>
                    <div className="zoom" style={{ height: '420px', borderRadius: '28px' }}>
                      <img className="fit" src={img('/assets/svc-governance.webp')} alt="" />
                    </div>
                    <div>
                      <p style={{ font: '600 20px/1.4 Manrope,sans-serif', color: '#C40511' }}>
                        {t('How can we use AI safely and responsibly?')}
                      </p>
                      <h2 className="h2" style={{ marginTop: '10px' }}>
                        {t('AI Governance & Security')}
                      </h2>
                      <p className="lead" style={{ margin: '16px 0 22px' }}>
                        {t(
                          'Adopt artificial intelligence with clear policies, appropriate safeguards and human accountability to protect your business, information and reputation.',
                        )}
                      </p>
                      <div className="row">
                        <a className="btn red" href={link('/services/governance')}>
                          {t('Open AI Governance & Security')}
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
                ) : null}
                {view.q4 ? (
                  <div className="two fade" style={{ gap: '50px' }}>
                    <div className="zoom" style={{ height: '420px', borderRadius: '28px' }}>
                      <img className="fit" src={img('/assets/svc-training.webp')} alt="" />
                    </div>
                    <div>
                      <p style={{ font: '600 20px/1.4 Manrope,sans-serif', color: '#C40511' }}>
                        {t('How can we prepare our employees to use AI effectively?')}
                      </p>
                      <h2 className="h2" style={{ marginTop: '10px' }}>
                        {t('AI Training & Adoption')}
                      </h2>
                      <p className="lead" style={{ margin: '16px 0 22px' }}>
                        {t(
                          'Equip your leadership and employees with the knowledge, practical skills and confidence to use artificial intelligence effectively, securely and responsibly.',
                        )}
                      </p>
                      <div className="row">
                        <a className="btn red" href={link('/services/training')}>
                          {t('Open AI Training & Adoption')}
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
                ) : null}
              </div>
            </section>
            <section className="sec pearl">
              <div className="w">
                <h2 className="h2" style={{ maxWidth: '700px' }}>
                  {t('Which question sounds like you?')}
                </h2>
                <div style={{ marginTop: '30px' }}>
                  <a
                    className="rv"
                    href={link('/services/consulting')}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))',
                      gap: '6px 30px',
                      alignItems: 'center',
                      padding: '22px 0',
                      borderBottom: '1px solid #C5D5EF',
                    }}
                  >
                    <b style={{ font: '700 25px/1.3 Manrope,sans-serif' }}>
                      {t('Where should we start with AI?')}
                    </b>
                    <span className="go">
                      {t('AI Consulting & Strategy')}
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
                    </span>
                  </a>
                  <a
                    className="rv"
                    href={link('/services/custom-ai')}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))',
                      gap: '6px 30px',
                      alignItems: 'center',
                      padding: '22px 0',
                      borderBottom: '1px solid #C5D5EF',
                    }}
                  >
                    <b style={{ font: '700 25px/1.3 Manrope,sans-serif' }}>
                      {t('What intelligent applications can you build for our business?')}
                    </b>
                    <span className="go">
                      {t('Custom AI Solutions')}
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
                    </span>
                  </a>
                  <a
                    className="rv"
                    href={link('/services/agents')}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))',
                      gap: '6px 30px',
                      alignItems: 'center',
                      padding: '22px 0',
                      borderBottom: '1px solid #C5D5EF',
                    }}
                  >
                    <b style={{ font: '700 25px/1.3 Manrope,sans-serif' }}>
                      {t('Which tasks and workflows can AI handle for us?')}
                    </b>
                    <span className="go">
                      {t('AI Agents & Automation')}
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
                    </span>
                  </a>
                  <a
                    className="rv"
                    href={link('/services/governance')}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))',
                      gap: '6px 30px',
                      alignItems: 'center',
                      padding: '22px 0',
                      borderBottom: '1px solid #C5D5EF',
                    }}
                  >
                    <b style={{ font: '700 25px/1.3 Manrope,sans-serif' }}>
                      {t('How can we use AI safely and responsibly?')}
                    </b>
                    <span className="go">
                      {t('AI Governance & Security')}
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
                    </span>
                  </a>
                  <a
                    className="rv"
                    href={link('/services/training')}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))',
                      gap: '6px 30px',
                      alignItems: 'center',
                      padding: '22px 0',
                      borderBottom: '1px solid #C5D5EF',
                    }}
                  >
                    <b style={{ font: '700 25px/1.3 Manrope,sans-serif' }}>
                      {t('How can we prepare our employees to use AI effectively?')}
                    </b>
                    <span className="go">
                      {t('AI Training & Adoption')}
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
                    </span>
                  </a>
                </div>
              </div>
            </section>
            <section className="sec">
              <div className="w">
                <div className="two" style={{ alignItems: 'end' }}>
                  <h2 className="h2">{t('Not sure where to begin?')}</h2>
                  <p className="lead" style={{ maxWidth: '460px' }}>
                    {t('Find your situation on the left. The right side shows a sensible first step. Or')}{' '}
                    <a
                      href={link('/help-me-decide')}
                      style={{ color: '#1D4FD0', textDecoration: 'underline', fontWeight: '600' }}
                    >
                      {t('let four questions decide')}
                    </a>
                    {'.'}
                  </p>
                </div>
                <div style={{ marginTop: '34px' }}>
                  <a
                    className="rv"
                    href={link('/services/consulting')}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))',
                      gap: '4px 40px',
                      padding: '20px 0',
                      borderTop: '1px solid #C5D5EF',
                    }}
                  >
                    <span style={{ font: '600 19px/1.45 Manrope,sans-serif' }}>
                      {t('We hear about AI everywhere but have no plan.')}
                    </span>
                    <span style={{ color: '#3B4A66' }}>
                      {t('A free readiness assessment, then one ranked list of ideas.')}
                    </span>
                  </a>
                  <a
                    className="rv"
                    href={link('/services/custom-ai')}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))',
                      gap: '4px 40px',
                      padding: '20px 0',
                      borderTop: '1px solid #C5D5EF',
                    }}
                  >
                    <span style={{ font: '600 19px/1.45 Manrope,sans-serif' }}>
                      {t('Our staff lose time looking for information.')}
                    </span>
                    <span style={{ color: '#3B4A66' }}>
                      {t('A knowledge assistant that shows its sources.')}
                    </span>
                  </a>
                  <a
                    className="rv"
                    href={link('/services/agents')}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))',
                      gap: '4px 40px',
                      padding: '20px 0',
                      borderTop: '1px solid #C5D5EF',
                    }}
                  >
                    <span style={{ font: '600 19px/1.45 Manrope,sans-serif' }}>
                      {t('We miss messages and forget follow-ups.')}
                    </span>
                    <span style={{ color: '#3B4A66' }}>
                      {t('One agent for one channel, with a person approving replies.')}
                    </span>
                  </a>
                  <a
                    className="rv"
                    href={link('/services/governance')}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))',
                      gap: '4px 40px',
                      padding: '20px 0',
                      borderTop: '1px solid #C5D5EF',
                    }}
                  >
                    <span style={{ font: '600 19px/1.45 Manrope,sans-serif' }}>
                      {t('People already use AI, and we do not know how.')}
                    </span>
                    <span style={{ color: '#3B4A66' }}>
                      {t('A one-page policy and a list of approved tools.')}
                    </span>
                  </a>
                  <a
                    className="rv"
                    href={link('/services/training')}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))',
                      gap: '4px 40px',
                      padding: '20px 0',
                      borderTop: '1px solid #C5D5EF',
                    }}
                  >
                    <span style={{ font: '600 19px/1.45 Manrope,sans-serif' }}>
                      {t('We bought tools that nobody uses.')}
                    </span>
                    <span style={{ color: '#3B4A66' }}>
                      {t('Short lessons built on the work each role already does.')}
                    </span>
                  </a>
                </div>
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
                  <h2 className="h2">{t('What could AI do for your business?')}</h2>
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
          <SiteFooter page="Services" />
        </div>
      </div>
    );
  }
}
