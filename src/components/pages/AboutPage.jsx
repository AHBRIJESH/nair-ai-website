'use client';

import React from 'react';
import TeamMembers from '@/components/site/TeamMembers';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import PartnerLogos from '@/components/site/PartnerLogos';
import SiteFooter from '@/components/layout/SiteFooter';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const M = [
  [
    '2006',
    'Our foundation',
    'Sunil Nair founded Nair Corporation, establishing a foundation in technology consulting and enterprise IT services.',
  ],
  [
    '2023',
    'Transition to AI',
    'Nair Corporation began its strategic transition toward artificial intelligence, intelligent automation and emerging technologies.',
  ],
  [
    '2026',
    'NAIR.AI is established',
    'A U.S.-based company dedicated to artificial intelligence, with an AI engineering team building solutions, agents, governance and training.',
  ],
];

export default class AboutPage extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { k: 2 };
  }

  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      pw: state.k * 33.5 + 4 + '%',
      mt: M[state.k][1],
      md: M[state.k][2],
      ...Object.fromEntries(
        [0, 1, 2].flatMap((k) => [
          ['g' + k, () => update({ k })],
          ['q' + k, k === state.k],
          ['c' + k, k === state.k ? '#102B54' : '#A9BEE3'],
          ['d' + k, k <= state.k ? '#E30613' : '#fff'],
        ]),
      ),
    };
  }

  render() {
    const view = this.values();
    const { t, img, link } = contentFor(this.context);
    return (
      <div className="pg">
        <div>
          <SiteHeader active="About Us" />
        </div>
        <main>
          <PageSections>
            <section className="top">
              <div className="w">
                <h1 className="h1" style={{ maxWidth: '980px' }}>
                  {t('Rooted in experience. Driven by innovation. Powered by AI.')}
                </h1>
                <p className="lead" style={{ maxWidth: '640px', marginTop: '22px' }}>
                  {t(
                    'NAIR.AI is a U.S.-based artificial intelligence technology company headquartered in New York. We help businesses of all sizes improve productivity, reduce operational costs and grow through practical, affordable and responsible AI.',
                  )}
                </p>
              </div>
            </section>
            <section className="sec">
              <div className="w">
                <div
                  style={{
                    position: 'relative',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
                    gap: '12px',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: '0',
                      right: '0',
                      bottom: '14px',
                      height: '4px',
                      borderRadius: '4px',
                      background: '#C5D5EF',
                    }}
                  >
                    <span
                      style={css(
                        `display:block;height:4px;border-radius:4px;background:#E30613;width:${view.pw};transition:width .7s`,
                      )}
                    />
                  </span>
                  <button
                    type="button"
                    onClick={view.g0}
                    onMouseEnter={view.g0}
                    aria-pressed={view.q0}
                    style={css(
                      `position:relative;padding-bottom:44px;font:800 clamp(44px,10vw,150px)/1 Manrope,sans-serif;letter-spacing:-.05em;color:${view.c0};transition:color .4s`,
                    )}
                  >
                    {t('2006')}
                    <span
                      aria-hidden="true"
                      style={css(
                        `position:absolute;left:0;bottom:4px;width:24px;height:24px;border-radius:50%;background:${view.d0};border:4px solid #fff;box-shadow:0 0 0 2px #102B54`,
                      )}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={view.g1}
                    onMouseEnter={view.g1}
                    aria-pressed={view.q1}
                    style={css(
                      `position:relative;padding-bottom:44px;font:800 clamp(44px,10vw,150px)/1 Manrope,sans-serif;letter-spacing:-.05em;color:${view.c1};transition:color .4s`,
                    )}
                  >
                    {t('2023')}
                    <span
                      aria-hidden="true"
                      style={css(
                        `position:absolute;left:0;bottom:4px;width:24px;height:24px;border-radius:50%;background:${view.d1};border:4px solid #fff;box-shadow:0 0 0 2px #102B54`,
                      )}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={view.g2}
                    onMouseEnter={view.g2}
                    aria-pressed={view.q2}
                    style={css(
                      `position:relative;padding-bottom:44px;font:800 clamp(44px,10vw,150px)/1 Manrope,sans-serif;letter-spacing:-.05em;color:${view.c2};transition:color .4s`,
                    )}
                  >
                    {t('2026')}
                    <span
                      aria-hidden="true"
                      style={css(
                        `position:absolute;left:0;bottom:4px;width:24px;height:24px;border-radius:50%;background:${view.d2};border:4px solid #fff;box-shadow:0 0 0 2px #102B54`,
                      )}
                    />
                  </button>
                </div>
                <div aria-live="polite" style={{ marginTop: '26px', minHeight: '130px', maxWidth: '680px' }}>
                  <h2 className="h2" style={{ fontSize: '34px' }}>
                    {t(view.mt)}
                  </h2>
                  <p className="lead" style={{ marginTop: '10px' }}>
                    {t(view.md)}
                  </p>
                </div>
              </div>
            </section>
            <section className="pearl sec">
              <div className="w two" style={{ alignItems: 'start' }}>
                <div className="rv">
                  <h2 className="h3" style={{ color: '#C40511' }}>
                    {t('Vision')}
                  </h2>
                  <p
                    style={{
                      font: '700 clamp(24px,2.5vw,36px)/1.3 Manrope,sans-serif',
                      letterSpacing: '-.02em',
                      marginTop: '12px',
                    }}
                  >
                    {t(
                      'To make artificial intelligence accessible and affordable for every business, everywhere.',
                    )}
                  </p>
                </div>
                <div className="rv">
                  <h2 className="h3" style={{ color: '#C40511' }}>
                    {t('Mission')}
                  </h2>
                  <p
                    style={{
                      font: '700 clamp(24px,2.5vw,36px)/1.3 Manrope,sans-serif',
                      letterSpacing: '-.02em',
                      marginTop: '12px',
                    }}
                  >
                    {t(
                      'To empower businesses through intelligent automation, customized AI solutions, responsible governance and workforce training that deliver measurable value.',
                    )}
                  </p>
                </div>
              </div>
            </section>
            <section className="sec" style={{ overflow: 'hidden' }}>
              <div className="w">
                <div className="two" style={{ gap: '60px', alignItems: 'center' }}>
                  <div style={{ position: 'relative' }}>
                    <svg
                      width="100%"
                      viewBox="0 0 660 345"
                      role="img"
                      aria-label="A crown of 25 rays, one for each year of IT experience. Fifteen red rays are years in technology consulting."
                    >
                      <path
                        className="yr"
                        style={{ animationDelay: '0.00s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(-86.4)"
                        fill="#0D2A6B"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.03s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(-79.2)"
                        fill="#0D2A6B"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.06s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(-72.0)"
                        fill="#0D2A6B"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.09s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(-64.8)"
                        fill="#0D2A6B"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.12s' }}
                        d="M-7.500 -196L7.500 -196L0 -318Z"
                        transform="translate(330 330) rotate(-57.6)"
                        fill="#0D2A6B"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.15s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(-50.4)"
                        fill="#0D2A6B"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.18s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(-43.2)"
                        fill="#0D2A6B"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.21s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(-36.0)"
                        fill="#0D2A6B"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.24s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(-28.8)"
                        fill="#0D2A6B"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.27s' }}
                        d="M-7.500 -196L7.500 -196L0 -318Z"
                        transform="translate(330 330) rotate(-21.6)"
                        fill="#0D2A6B"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.30s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(-14.4)"
                        fill="#E30613"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.33s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(-7.2)"
                        fill="#E30613"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.36s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(0.0)"
                        fill="#E30613"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.39s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(7.2)"
                        fill="#E30613"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.42s' }}
                        d="M-7.500 -196L7.500 -196L0 -318Z"
                        transform="translate(330 330) rotate(14.4)"
                        fill="#E30613"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.45s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(21.6)"
                        fill="#E30613"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.48s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(28.8)"
                        fill="#E30613"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.51s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(36.0)"
                        fill="#E30613"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.54s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(43.2)"
                        fill="#E30613"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.57s' }}
                        d="M-7.500 -196L7.500 -196L0 -318Z"
                        transform="translate(330 330) rotate(50.4)"
                        fill="#E30613"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.60s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(57.6)"
                        fill="#E30613"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.63s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(64.8)"
                        fill="#E30613"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.66s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(72.0)"
                        fill="#E30613"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.69s' }}
                        d="M-7.500 -196L7.500 -196L0 -296Z"
                        transform="translate(330 330) rotate(79.2)"
                        fill="#E30613"
                      />
                      <path
                        className="yr"
                        style={{ animationDelay: '0.72s' }}
                        d="M-7.500 -196L7.500 -196L0 -318Z"
                        transform="translate(330 330) rotate(86.4)"
                        fill="#E30613"
                      />
                      <path d="M150 330a180 180 0 0 1 360 0" fill="none" stroke="#0D2A6B" strokeWidth="3" />
                      <text
                        x="330"
                        y="268"
                        textAnchor="middle"
                        style={{ font: '800 104px Manrope,sans-serif', letterSpacing: '-5px' }}
                        fill="#0D2A6B"
                      >
                        {t('25+')}
                      </text>
                      <text
                        x="330"
                        y="312"
                        textAnchor="middle"
                        style={{ font: '600 24px Manrope,sans-serif' }}
                        fill="#0D2A6B"
                      >
                        {t('years in IT')}
                      </text>
                    </svg>
                    <p
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '8px 28px',
                        justifyContent: 'center',
                        marginTop: '18px',
                        fontSize: '16px',
                      }}
                    >
                      <span>
                        <i
                          style={{
                            display: 'inline-block',
                            width: '14px',
                            height: '14px',
                            borderRadius: '4px',
                            background: '#E30613',
                            marginRight: '9px',
                            verticalAlign: '-1px',
                          }}
                        />
                        {t('15+ years in technology consulting')}
                      </span>
                      <span>
                        <i
                          style={{
                            display: 'inline-block',
                            width: '14px',
                            height: '14px',
                            borderRadius: '4px',
                            background: '#0D2A6B',
                            marginRight: '9px',
                            verticalAlign: '-1px',
                          }}
                        />
                        {t('Other IT experience')}
                      </span>
                    </p>
                  </div>
                  <div>
                    <p style={{ font: '600 20px/1.4 Manrope,sans-serif', color: '#C40511' }}>
                      {t('Meet our founder')}
                    </p>
                    <h2
                      style={{
                        font: '800 clamp(52px,7vw,104px)/.98 Manrope,sans-serif',
                        letterSpacing: '-.045em',
                        color: '#0D2A6B',
                        marginTop: '8px',
                      }}
                    >
                      {t('Sunil Nair')}
                    </h2>
                    <p style={{ font: '700 22px/1.4 Manrope,sans-serif', marginTop: '14px' }}>
                      {t('Founder & CEO')}
                    </p>
                    <p className="lead" style={{ marginTop: '16px' }}>
                      {t(
                        'Sunil is a technology entrepreneur who leads the direction of NAIR.AI. He founded Nair Corporation in 2006 and NAIR.AI in 2026.',
                      )}
                    </p>
                    <p style={{ marginTop: '14px', color: '#3B4A66' }}>
                      {t(
                        'His background includes work at Deloitte and Weill Cornell Medicine. Prior employers are not endorsements.',
                      )}
                    </p>
                  </div>
                </div>
                <blockquote
                  className="rv"
                  style={{
                    margin: '64px 0 0',
                    font: '700 clamp(25px,3vw,44px)/1.32 Manrope,sans-serif',
                    letterSpacing: '-.022em',
                    color: '#0D2A6B',
                    maxWidth: '1120px',
                  }}
                >
                  {t(
                    '“I believe AI should be accessible to every business. Our commitment is to simplify AI, protect your information, empower your people, and deliver solutions that make a meaningful difference to your business.”',
                  )}
                </blockquote>
                <div style={{ marginTop: '20px' }}>
                  <a className="go" href={link('https://www.linkedin.com/in/nairai/')}>
                    {t('Connect with Sunil on LinkedIn')}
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
              <div className="w">
                <div className="two" style={{ alignItems: 'end' }}>
                  <h2 className="h2">{t('The team beside you, from first call to launch')}</h2>
                  <p className="lead" style={{ maxWidth: '500px' }}>
                    {t(
                      'A dedicated team of AI and machine learning professionals in the United States and India. They build custom AI, automation, governance and training under one roof.',
                    )}
                  </p>
                </div>
                <div className="tmr" style={{ marginTop: '54px' }}>
                  <div className="rv tm">
                    <span className="tmd" aria-hidden="true">
                      <svg width="54" height="42" viewBox="0 0 66 50">
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(-64)"
                          fill="#E30613"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(-32)"
                          fill="#B9CDEE"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(0)"
                          fill="#B9CDEE"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(32)"
                          fill="#B9CDEE"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(64)"
                          fill="#B9CDEE"
                        />
                      </svg>
                    </span>
                    <p style={{ font: '600 17px/1.4 Inter,sans-serif', color: '#3B4A66' }}>
                      {t('First conversation')}
                    </p>
                    <h3
                      style={{
                        font: '700 clamp(22px,2vw,29px)/1.25 Manrope,sans-serif',
                        letterSpacing: '-.02em',
                        color: '#0D2A6B',
                      }}
                    >
                      {t('Consultants')}
                    </h3>
                    <p style={{ fontSize: '17px', lineHeight: '1.55', color: '#3B4A66' }}>
                      {t(
                        'They listen, find the task that costs you the most time and tell you where to begin.',
                      )}
                    </p>
                  </div>
                  <div className="rv tm">
                    <span className="tmd" aria-hidden="true">
                      <svg width="54" height="42" viewBox="0 0 66 50">
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(-64)"
                          fill="#B9CDEE"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(-32)"
                          fill="#E30613"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(0)"
                          fill="#B9CDEE"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(32)"
                          fill="#B9CDEE"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(64)"
                          fill="#B9CDEE"
                        />
                      </svg>
                    </span>
                    <p style={{ font: '600 17px/1.4 Inter,sans-serif', color: '#3B4A66' }}>{t('Building')}</p>
                    <h3
                      style={{
                        font: '700 clamp(22px,2vw,29px)/1.25 Manrope,sans-serif',
                        letterSpacing: '-.02em',
                        color: '#0D2A6B',
                      }}
                    >
                      {t('AI and machine learning engineers')}
                    </h3>
                    <p style={{ fontSize: '17px', lineHeight: '1.55', color: '#3B4A66' }}>
                      {t(
                        'They build the tool around your documents and your rules, and test it with your examples.',
                      )}
                    </p>
                  </div>
                  <div className="rv tm">
                    <span className="tmd" aria-hidden="true">
                      <svg width="54" height="42" viewBox="0 0 66 50">
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(-64)"
                          fill="#B9CDEE"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(-32)"
                          fill="#B9CDEE"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(0)"
                          fill="#E30613"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(32)"
                          fill="#B9CDEE"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(64)"
                          fill="#B9CDEE"
                        />
                      </svg>
                    </span>
                    <p style={{ font: '600 17px/1.4 Inter,sans-serif', color: '#3B4A66' }}>
                      {t('Connecting')}
                    </p>
                    <h3
                      style={{
                        font: '700 clamp(22px,2vw,29px)/1.25 Manrope,sans-serif',
                        letterSpacing: '-.02em',
                        color: '#0D2A6B',
                      }}
                    >
                      {t('Automation specialists')}
                    </h3>
                    <p style={{ fontSize: '17px', lineHeight: '1.55', color: '#3B4A66' }}>
                      {t('They link it to the software you already use, so nobody has to copy and paste.')}
                    </p>
                  </div>
                  <div className="rv tm">
                    <span className="tmd" aria-hidden="true">
                      <svg width="54" height="42" viewBox="0 0 66 50">
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(-64)"
                          fill="#B9CDEE"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(-32)"
                          fill="#B9CDEE"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(0)"
                          fill="#B9CDEE"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(32)"
                          fill="#E30613"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(64)"
                          fill="#B9CDEE"
                        />
                      </svg>
                    </span>
                    <p style={{ font: '600 17px/1.4 Inter,sans-serif', color: '#3B4A66' }}>
                      {t('Protecting')}
                    </p>
                    <h3
                      style={{
                        font: '700 clamp(22px,2vw,29px)/1.25 Manrope,sans-serif',
                        letterSpacing: '-.02em',
                        color: '#0D2A6B',
                      }}
                    >
                      {t('Governance specialists')}
                    </h3>
                    <p style={{ fontSize: '17px', lineHeight: '1.55', color: '#3B4A66' }}>
                      {t('They set who can see what, mask private details and name a person to approve.')}
                    </p>
                  </div>
                  <div className="rv tm">
                    <span className="tmd" aria-hidden="true">
                      <svg width="54" height="42" viewBox="0 0 66 50">
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(-64)"
                          fill="#B9CDEE"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(-32)"
                          fill="#B9CDEE"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(0)"
                          fill="#B9CDEE"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(32)"
                          fill="#B9CDEE"
                        />
                        <path
                          d="M-3.500 -18L3.500 -18L0 -42Z"
                          transform="translate(33 46) rotate(64)"
                          fill="#E30613"
                        />
                      </svg>
                    </span>
                    <p style={{ font: '600 17px/1.4 Inter,sans-serif', color: '#3B4A66' }}>{t('Teaching')}</p>
                    <h3
                      style={{
                        font: '700 clamp(22px,2vw,29px)/1.25 Manrope,sans-serif',
                        letterSpacing: '-.02em',
                        color: '#0D2A6B',
                      }}
                    >
                      {t('Trainers')}
                    </h3>
                    <p style={{ fontSize: '17px', lineHeight: '1.55', color: '#3B4A66' }}>
                      {t('They teach each role with its own daily work, and stay in touch after launch.')}
                    </p>
                  </div>
                </div>
                <TeamMembers />
              </div>
            </section>
            <section className="sec pearl">
              <div className="w">
                <h2 className="h2">{t('What we hold on to')}</h2>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))',
                    gap: '30px',
                    marginTop: '36px',
                  }}
                >
                  <div className="rv">
                    <svg width="66" height="58" viewBox="0 0 66 58" aria-hidden="true">
                      <path
                        d="M-3 -22L3 -22L0 -46Z"
                        transform="translate(33 54) rotate(-60)"
                        fill="#E30613"
                      />
                      <path
                        d="M-3 -22L3 -22L0 -46Z"
                        transform="translate(33 54) rotate(-40)"
                        fill="#102B54"
                      />
                      <path
                        d="M-3 -22L3 -22L0 -46Z"
                        transform="translate(33 54) rotate(-20)"
                        fill="#102B54"
                      />
                      <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(0)" fill="#102B54" />
                      <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(20)" fill="#102B54" />
                      <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(40)" fill="#102B54" />
                      <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(60)" fill="#102B54" />
                    </svg>
                    <h3 className="h3" style={{ marginTop: '16px' }}>
                      {t('Innovation')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t('Continuously exploring smarter ways to solve business challenges.')}
                    </p>
                  </div>
                  <div className="rv">
                    <svg width="66" height="58" viewBox="0 0 66 58" aria-hidden="true">
                      <path
                        d="M-3 -22L3 -22L0 -46Z"
                        transform="translate(33 54) rotate(-60)"
                        fill="#102B54"
                      />
                      <path
                        d="M-3 -22L3 -22L0 -46Z"
                        transform="translate(33 54) rotate(-40)"
                        fill="#102B54"
                      />
                      <path
                        d="M-3 -22L3 -22L0 -46Z"
                        transform="translate(33 54) rotate(-20)"
                        fill="#E30613"
                      />
                      <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(0)" fill="#102B54" />
                      <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(20)" fill="#102B54" />
                      <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(40)" fill="#102B54" />
                      <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(60)" fill="#102B54" />
                    </svg>
                    <h3 className="h3" style={{ marginTop: '16px' }}>
                      {t('Integrity')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t('Honesty, transparency and accountability.')}
                    </p>
                  </div>
                  <div className="rv">
                    <svg width="66" height="58" viewBox="0 0 66 58" aria-hidden="true">
                      <path
                        d="M-3 -22L3 -22L0 -46Z"
                        transform="translate(33 54) rotate(-60)"
                        fill="#102B54"
                      />
                      <path
                        d="M-3 -22L3 -22L0 -46Z"
                        transform="translate(33 54) rotate(-40)"
                        fill="#102B54"
                      />
                      <path
                        d="M-3 -22L3 -22L0 -46Z"
                        transform="translate(33 54) rotate(-20)"
                        fill="#102B54"
                      />
                      <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(0)" fill="#102B54" />
                      <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(20)" fill="#E30613" />
                      <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(40)" fill="#102B54" />
                      <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(60)" fill="#102B54" />
                    </svg>
                    <h3 className="h3" style={{ marginTop: '16px' }}>
                      {t('Accessibility')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t('Practical and affordable AI for businesses of every size.')}
                    </p>
                  </div>
                  <div className="rv">
                    <svg width="66" height="58" viewBox="0 0 66 58" aria-hidden="true">
                      <path
                        d="M-3 -22L3 -22L0 -46Z"
                        transform="translate(33 54) rotate(-60)"
                        fill="#102B54"
                      />
                      <path
                        d="M-3 -22L3 -22L0 -46Z"
                        transform="translate(33 54) rotate(-40)"
                        fill="#102B54"
                      />
                      <path
                        d="M-3 -22L3 -22L0 -46Z"
                        transform="translate(33 54) rotate(-20)"
                        fill="#102B54"
                      />
                      <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(0)" fill="#102B54" />
                      <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(20)" fill="#102B54" />
                      <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(40)" fill="#102B54" />
                      <path d="M-3 -22L3 -22L0 -46Z" transform="translate(33 54) rotate(60)" fill="#E30613" />
                    </svg>
                    <h3 className="h3" style={{ marginTop: '16px' }}>
                      {t('Responsible AI')}
                    </h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t('Privacy, security, fairness and human oversight come first.')}
                    </p>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec">
              <div className="w">
                <div className="two" style={{ alignItems: 'end' }}>
                  <h2 className="h2">{t('How we work with you')}</h2>
                  <p className="lead" style={{ maxWidth: '460px' }}>
                    {t('Four promises we keep on every project, large or small.')}
                  </p>
                </div>
                <div style={{ marginTop: '38px' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))',
                      gap: '30px 40px',
                    }}
                  >
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('We speak plainly')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('No jargon. If something will not work, we say so early.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('We start small')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('One task, one team and one number to measure.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('We show our work')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('You see the sources, the tests and the costs.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('We stay after launch')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Training, monitoring and improvements continue.')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section>
              <div className="w zoom" style={{ height: 'clamp(260px,34vw,480px)', borderRadius: '32px' }}>
                <div className="par" style={{ height: '100%' }}>
                  <img
                    className="fit"
                    src={img('/assets/about-workshop.webp')}
                    alt="A team planning a project together at a wall of notes"
                    style={{ objectPosition: '50% 40%' }}
                  />
                </div>
              </div>
            </section>
            <section className="sec">
              <div className="w">
                <h2 className="h2">{t('Technology we work with')}</h2>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,340px),1fr))',
                    gap: '0 50px',
                    marginTop: '28px',
                  }}
                >
                  <div className="rv" style={{ padding: '24px 0', borderTop: '2px solid #102B54' }}>
                    <h3 className="h3">{t('Generative and agentic AI')}</h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t(
                        'Assistants that understand requests, generate content and perform authorized tasks.',
                      )}
                    </p>
                  </div>
                  <div className="rv" style={{ padding: '24px 0', borderTop: '2px solid #102B54' }}>
                    <h3 className="h3">{t('Machine learning and prediction')}</h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t('Identify patterns, anticipate trends and support informed decisions.')}
                    </p>
                  </div>
                  <div className="rv" style={{ padding: '24px 0', borderTop: '2px solid #102B54' }}>
                    <h3 className="h3">{t('Computer vision')}</h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t('Analyze images and video for inspections, quality and safety.')}
                    </p>
                  </div>
                  <div className="rv" style={{ padding: '24px 0', borderTop: '2px solid #102B54' }}>
                    <h3 className="h3">{t('Knowledge and documents')}</h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t('Extract information and retrieve accurate, source-referenced answers.')}
                    </p>
                  </div>
                  <div className="rv" style={{ padding: '24px 0', borderTop: '2px solid #102B54' }}>
                    <h3 className="h3">{t('Cloud and automation')}</h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t('Connect applications and automate repetitive workflows.')}
                    </p>
                  </div>
                  <div className="rv" style={{ padding: '24px 0', borderTop: '2px solid #102B54' }}>
                    <h3 className="h3">{t('Governance and security')}</h3>
                    <p style={{ marginTop: '6px', color: '#3B4A66' }}>
                      {t('Establish safeguards, monitor performance and protect information.')}
                    </p>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec pearl">
              <div className="w">
                <div className="two" style={{ alignItems: 'end' }}>
                  <h2 className="h2">{t('Local expertise. Global vision.')}</h2>
                  <p className="lead">
                    {t(
                      'Headquartered in New York, with engineering and development teams across the United States and India, we welcome organizations of all sizes and industries worldwide.',
                    )}
                  </p>
                </div>
                <div style={{ position: 'relative', marginTop: '40px' }}>
                  <img src={img('/assets/map.svg')} alt="Dotted world map" style={{ width: '100%' }} />
                  <svg
                    viewBox="0 20 960 400"
                    width="100%"
                    height="100%"
                    aria-hidden="true"
                    style={{ position: 'absolute', inset: '0' }}
                  >
                    <path
                      className="draw"
                      pathLength="1"
                      d="M273 156Q480 20 699 214"
                      fill="none"
                      stroke="#E30613"
                      strokeWidth="3"
                    />
                    <circle cx="273" cy="156" r="8" fill="#E30613" />
                    <circle
                      cx="273"
                      cy="156"
                      r="16"
                      fill="none"
                      stroke="#E30613"
                      strokeWidth="2"
                      style={{ animation: 'pulse 2.4s infinite', transformOrigin: '273px 156px' }}
                    />
                    <circle cx="699" cy="214" r="8" fill="#102B54" />
                  </svg>
                  <b
                    style={{
                      position: 'absolute',
                      left: '28.4%',
                      top: '41%',
                      transform: 'translate(-50%,0)',
                      background: '#fff',
                      borderRadius: '10px',
                      padding: '6px 12px',
                      font: '700 clamp(13px,1.2vw,16px)/1.3 Manrope,sans-serif',
                      boxShadow: '0 10px 20px -10px rgba(6,20,46,.4)',
                    }}
                  >
                    {t('New York, headquarters')}
                  </b>
                  <b
                    style={{
                      position: 'absolute',
                      left: '72.8%',
                      top: '55%',
                      transform: 'translate(-50%,0)',
                      background: '#fff',
                      borderRadius: '10px',
                      padding: '6px 12px',
                      font: '700 clamp(13px,1.2vw,16px)/1.3 Manrope,sans-serif',
                      boxShadow: '0 10px 20px -10px rgba(6,20,46,.4)',
                    }}
                  >
                    {t('India, engineering')}
                  </b>
                </div>
              </div>
            </section>
            <PartnerLogos />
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
                  <h2 className="h2">{t('Let’s explore what’s possible')}</h2>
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
          <SiteFooter page="About us" />
        </div>
      </div>
    );
  }
}
