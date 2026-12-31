'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SolutionLevels from '@/components/sections/SolutionLevels';
import SiteFooter from '@/components/layout/SiteFooter';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

export default class SolutionsPage extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = {};
  }
  componentDidMount() {
    const f = () => {
      const t = document.getElementById(location.hash.slice(1));
      if (t) t.scrollIntoView({ block: 'start' });
    };
    if (location.hash)
      [500, 1300].forEach((d) =>
        setTimeout(() => {
          if (!this.mv) f();
        }, d),
      );
    this.w = () => {
      this.mv = 1;
    };
    addEventListener('wheel', this.w, { passive: true });
    addEventListener('touchmove', this.w, { passive: true });
  }
  componentWillUnmount() {
    removeEventListener('wheel', this.w);
    removeEventListener('touchmove', this.w);
  }
  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {};
  }

  render() {
    const { t, img, link } = contentFor(this.context);
    return (
      <div className="pg">
        <div>
          <SiteHeader active="Services" />
        </div>
        <main>
          <PageSections>
            <section className="top" style={{ paddingBottom: '0' }}>
              <div className="w">
                <h1 className="h1" style={{ maxWidth: '820px' }}>
                  {t('AI Solutions for Every Business')}
                </h1>
                <p className="lead" style={{ marginTop: '18px', maxWidth: '560px' }}>
                  {t(
                    'Choose the right level of AI transformation for your business. You can start small and move up when you are ready.',
                  )}
                </p>
              </div>
              <div>
                <SolutionLevels />
              </div>
            </section>
            <section className="sec sld d0" id="essential">
              <div className="w slg">
                <div>
                  <svg className="lsun " width="150" height="84" viewBox="-75 -84 150 84" aria-hidden="true">
                    <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(-75.0)" fill="#0D2A6B" />
                    <path d="M-6.500 -34L6.500 -34L0 -82Z" transform="rotate(0.0)" fill="#E30613" />
                    <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(75.0)" fill="#0D2A6B" />
                    <path d="M-26 0a26 26 0 0 1 52 0z" fill="#0D2A6B" />
                  </svg>
                  <h2 className="h1" style={{ marginTop: '22px' }}>
                    {t('Essential')}
                  </h2>
                  <p className="slq">{t('Start your AI journey')}</p>
                  <p className="lead" style={{ marginTop: '14px', maxWidth: '420px' }}>
                    {t('You want to begin with one clear task and see what AI can do.')}
                  </p>
                  <div className="row" style={{ marginTop: '28px' }}>
                    <a className="btn red" href={link('/book')}>
                      {t('Start with Essential')}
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
                  <a className="slr" href={link('/assessment')}>
                    <span>
                      <b>{t('AI readiness assessment')}</b>
                      <small>
                        {t('Find the task where AI can help first, and the ones to leave alone.')}
                      </small>
                    </span>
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
                  <a className="slr" href={link('/services/custom-ai')}>
                    <span>
                      <b>{t('Foundational AI solutions')}</b>
                      <small>{t('One simple tool, set up around work your team already does.')}</small>
                    </span>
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
                  <a className="slr" href={link('/services/agents')}>
                    <span>
                      <b>{t('Basic workflow automation')}</b>
                      <small>
                        {t('Reminders, forms and routine updates prepared for a person to approve.')}
                      </small>
                    </span>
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
                  <a className="slr" href={link('/services/training')}>
                    <span>
                      <b>{t('AI awareness training')}</b>
                      <small>
                        {t('Plain-language sessions, so everyone knows what AI may and may not do.')}
                      </small>
                    </span>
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
            <section className="sec sld d1" id="professional">
              <div className="w slg">
                <div>
                  <svg className="lsun " width="190" height="106" viewBox="-75 -84 150 84" aria-hidden="true">
                    <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(-75.0)" fill="#0D2A6B" />
                    <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(-37.5)" fill="#0D2A6B" />
                    <path d="M-6.500 -34L6.500 -34L0 -82Z" transform="rotate(0.0)" fill="#E30613" />
                    <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(37.5)" fill="#0D2A6B" />
                    <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(75.0)" fill="#0D2A6B" />
                    <path d="M-26 0a26 26 0 0 1 52 0z" fill="#0D2A6B" />
                  </svg>
                  <h2 className="h1" style={{ marginTop: '22px' }}>
                    {t('Professional')}
                  </h2>
                  <p className="slq">{t('Accelerate your AI transformation')}</p>
                  <p className="lead" style={{ marginTop: '14px', maxWidth: '420px' }}>
                    {t('You know AI can help, and you want it inside your daily work.')}
                  </p>
                  <div className="row" style={{ marginTop: '28px' }}>
                    <a className="btn red" href={link('/book')}>
                      {t('Start with Professional')}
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
                  <a className="slr" href={link('/services/custom-ai')}>
                    <span>
                      <b>{t('Customized AI solutions')}</b>
                      <small>{t('Tools shaped around your documents, your rules and your customers.')}</small>
                    </span>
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
                  <a className="slr" href={link('/services/agents')}>
                    <span>
                      <b>{t('AI agents and intelligent automation')}</b>
                      <small>
                        {t('Agents that carry a task from start to finish and ask when they are unsure.')}
                      </small>
                    </span>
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
                  <a className="slr" href={link('/services/custom-ai')}>
                    <span>
                      <b>{t('Business systems integration')}</b>
                      <small>{t('AI connected to the software your team already uses.')}</small>
                    </span>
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
                  <a className="slr" href={link('/services/governance')}>
                    <span>
                      <b>{t('AI governance and workforce training')}</b>
                      <small>{t('Clear rules for data, and people who know how to follow them.')}</small>
                    </span>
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
            <section className="sec sld d2" id="enterprise">
              <div className="w slg">
                <div>
                  <svg className="lsun " width="240" height="134" viewBox="-75 -84 150 84" aria-hidden="true">
                    <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(-75.0)" fill="#0D2A6B" />
                    <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(-56.2)" fill="#0D2A6B" />
                    <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(-37.5)" fill="#0D2A6B" />
                    <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(-18.8)" fill="#0D2A6B" />
                    <path d="M-6.500 -34L6.500 -34L0 -82Z" transform="rotate(0.0)" fill="#E30613" />
                    <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(18.8)" fill="#0D2A6B" />
                    <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(37.5)" fill="#0D2A6B" />
                    <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(56.2)" fill="#0D2A6B" />
                    <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(75.0)" fill="#0D2A6B" />
                    <path d="M-26 0a26 26 0 0 1 52 0z" fill="#0D2A6B" />
                  </svg>
                  <h2 className="h1" style={{ marginTop: '22px' }}>
                    {t('Enterprise')}
                  </h2>
                  <p className="slq">{t('Transform your business at scale')}</p>
                  <p className="lead" style={{ marginTop: '14px', maxWidth: '420px' }}>
                    {t('Several teams or locations need AI that works together safely.')}
                  </p>
                  <div className="row" style={{ marginTop: '28px' }}>
                    <a className="btn wht" href={link('/book')}>
                      {t('Start with Enterprise')}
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
                  <a className="slr" href={link('/services/consulting')}>
                    <span>
                      <b>{t('Enterprise-grade AI architecture')}</b>
                      <small>
                        {t('One plan for models, data and access across the whole organization.')}
                      </small>
                    </span>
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
                  <a className="slr" href={link('/services/agents')}>
                    <span>
                      <b>{t('Advanced multi-agent solutions')}</b>
                      <small>
                        {t('Several agents that share work, with people approving the important steps.')}
                      </small>
                    </span>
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
                  <a className="slr" href={link('/services/custom-ai')}>
                    <span>
                      <b>{t('Custom integrations')}</b>
                      <small>{t('Connections built for the systems only your business has.')}</small>
                    </span>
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
                  <a className="slr" href={link('/services/governance')}>
                    <span>
                      <b>{t('Comprehensive governance and support')}</b>
                      <small>{t('Policies, monitoring and a team to call as your use of AI grows.')}</small>
                    </span>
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
            <section className="sec pearl">
              <div className="w two">
                <div>
                  <h2 className="h2">{t('What does it cost?')}</h2>
                </div>
                <div>
                  <p className="lead">
                    {t(
                      'Pricing depends on complexity, integrations, usage, infrastructure and ongoing support. We work with you to find an approach that fits your needs and budget.',
                    )}
                  </p>
                  <div style={{ marginTop: '14px' }}>
                    <a className="go" href={link('/calculator')}>
                      {t('Estimate what you could save')}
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
                  <h2 className="h2">{t('Not sure which level fits?')}</h2>
                  <p className="lead" style={{ margin: '18px 0 28px' }}>
                    {t(
                      'Take the first step with a complimentary AI readiness assessment. You leave with a clear starting point.',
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
          <SiteFooter page="AI solutions by level" />
        </div>
      </div>
    );
  }
}
