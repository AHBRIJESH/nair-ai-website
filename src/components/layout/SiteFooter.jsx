'use client';

import React from 'react';
import { FooterExtraLinks } from '@/components/site/FooterExtras';
import { FooterPhone } from '@/components/site/FooterExtras';
import SiteOverlays from '@/components/layout/SiteOverlays';
import BrandLogo from '@/components/layout/BrandLogo';
import { submit } from '@/lib/client/api';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

export default class SiteFooter extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { v: '', m: '', ok: false };
  }

  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      nf: !state.ok,
      nv: state.v,
      nM: state.m,
      nC: state.ok ? '#0D2A6B' : '#B10410',
      nS: (e) => update({ v: e.target.value, m: '' }),
      nGo: (e) => {
        e.preventDefault();
        if (!/^\S+@\S+\.\S+$/.test(state.v)) return update({ m: 'Please enter a valid email address.' });
        submit('/api/subscribers', { email: state.v.trim(), source: 'Footer form' })
          .then(() => update({ ok: true, m: 'Thank you. You are on the list.' }))
          .catch((er) => update({ m: er.message }));
      },
      page: this.props.page || '',
      fT: () => dispatchEvent(new CustomEvent('nair', { detail: 'terms' })),
      fP: () => dispatchEvent(new CustomEvent('nair', { detail: 'privacy' })),
      fC: () => dispatchEvent(new CustomEvent('nair', { detail: 'cookies' })),
      fA: () => dispatchEvent(new CustomEvent('nair', { detail: 'accessibility' })),
      fD: () => dispatchEvent(new CustomEvent('nair', { detail: 'ai-disclaimer' })),
    };
  }

  render() {
    const view = this.values();
    const { t, link } = contentFor(this.context, 'global');
    return (
      <footer className="pg" style={{ minHeight: '0' }}>
        <svg
          width="100%"
          height="120"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{ display: 'block', marginBottom: '-1px' }}
        >
          <path d="M-6 0L6 0L0 -50Z" transform="translate(128 90) rotate(-31)" fill="#102B54" />
          <path d="M-6 0L6 0L0 -50Z" transform="translate(296 73) rotate(-22)" fill="#102B54" />
          <path d="M-6 0L6 0L0 -50Z" transform="translate(466 62) rotate(-13)" fill="#102B54" />
          <path d="M-6 0L6 0L0 -50Z" transform="translate(720 56) rotate(0)" fill="#E30613" />
          <path d="M-6 0L6 0L0 -50Z" transform="translate(974 62) rotate(13)" fill="#102B54" />
          <path d="M-6 0L6 0L0 -50Z" transform="translate(1144 73) rotate(22)" fill="#102B54" />
          <path d="M-6 0L6 0L0 -50Z" transform="translate(1312 90) rotate(31)" fill="#102B54" />
          <path d="M0 121V100Q720 0 1440 100V121Z" fill="#EFF5FF" />
        </svg>
        <div style={{ background: '#EFF5FF', padding: '30px 0 clamp(46px,calc(130px - 6vw),100px)' }}>
          <div className="w">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
                gap: '36px',
              }}
            >
              <div>
                <a href={link('/')} aria-label="NAIR.AI home">
                  <BrandLogo width="180" />
                </a>
                <p style={{ marginTop: '18px', color: '#3B4A66', fontSize: '16px' }}>
                  {t('Practical, affordable and responsible AI solutions for businesses of every size.')}
                </p>
                <p style={{ marginTop: '14px', fontWeight: '500', fontSize: '16px' }}>
                  {t('New York, United States')}
                  <br />
                  {t('info@nair.ai')}
                </p>
                <FooterPhone />
              </div>
              <div>
                <h3 style={{ font: '700 16px/1.5 Manrope,sans-serif' }}>{t('Services')}</h3>
                <ul style={{ marginTop: '8px' }}>
                  <li>
                    <a
                      href={link('/services/consulting')}
                      style={{
                        display: 'inline-block',
                        padding: '6px 0',
                        color: '#3B4A66',
                        fontSize: '16px',
                      }}
                    >
                      {t('AI Consulting & Strategy')}
                    </a>
                  </li>
                  <li>
                    <a
                      href={link('/services/custom-ai')}
                      style={{
                        display: 'inline-block',
                        padding: '6px 0',
                        color: '#3B4A66',
                        fontSize: '16px',
                      }}
                    >
                      {t('Custom AI Solutions')}
                    </a>
                  </li>
                  <li>
                    <a
                      href={link('/services/agents')}
                      style={{
                        display: 'inline-block',
                        padding: '6px 0',
                        color: '#3B4A66',
                        fontSize: '16px',
                      }}
                    >
                      {t('AI Agents & Automation')}
                    </a>
                  </li>
                  <li>
                    <a
                      href={link('/services/governance')}
                      style={{
                        display: 'inline-block',
                        padding: '6px 0',
                        color: '#3B4A66',
                        fontSize: '16px',
                      }}
                    >
                      {t('AI Governance & Security')}
                    </a>
                  </li>
                  <li>
                    <a
                      href={link('/services/training')}
                      style={{
                        display: 'inline-block',
                        padding: '6px 0',
                        color: '#3B4A66',
                        fontSize: '16px',
                      }}
                    >
                      {t('AI Training & Adoption')}
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 style={{ font: '700 16px/1.5 Manrope,sans-serif' }}>{t('Explore')}</h3>
                <ul style={{ marginTop: '8px' }}>
                  <li>
                    <a
                      href={link('/industries')}
                      style={{
                        display: 'inline-block',
                        padding: '6px 0',
                        color: '#3B4A66',
                        fontSize: '16px',
                      }}
                    >
                      {t('Industries')}
                    </a>
                  </li>
                  <li>
                    <a
                      href={link('/ai-in-action')}
                      style={{
                        display: 'inline-block',
                        padding: '6px 0',
                        color: '#3B4A66',
                        fontSize: '16px',
                      }}
                    >
                      {t('AI in Action')}
                    </a>
                  </li>
                  <li>
                    <a
                      href={link('/help-me-decide')}
                      style={{
                        display: 'inline-block',
                        padding: '6px 0',
                        color: '#3B4A66',
                        fontSize: '16px',
                      }}
                    >
                      {t('Help me decide')}
                    </a>
                  </li>
                  <li>
                    <a
                      href={link('/assessment')}
                      style={{
                        display: 'inline-block',
                        padding: '6px 0',
                        color: '#3B4A66',
                        fontSize: '16px',
                      }}
                    >
                      {t('Readiness assessment')}
                    </a>
                  </li>
                  <li>
                    <a
                      href={link('/calculator')}
                      style={{
                        display: 'inline-block',
                        padding: '6px 0',
                        color: '#3B4A66',
                        fontSize: '16px',
                      }}
                    >
                      {t('Savings calculator')}
                    </a>
                  </li>
                  <li>
                    <a
                      href={link('/journal')}
                      style={{
                        display: 'inline-block',
                        padding: '6px 0',
                        color: '#3B4A66',
                        fontSize: '16px',
                      }}
                    >
                      {t('Journal')}
                    </a>
                  </li>
                  <li>
                    <a
                      href={link('/faq')}
                      style={{
                        display: 'inline-block',
                        padding: '6px 0',
                        color: '#3B4A66',
                        fontSize: '16px',
                      }}
                    >
                      {t('FAQ')}
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 style={{ font: '700 16px/1.5 Manrope,sans-serif' }}>{t('Company')}</h3>
                <ul style={{ marginTop: '8px' }}>
                  <li>
                    <a
                      href={link('/about')}
                      style={{
                        display: 'inline-block',
                        padding: '6px 0',
                        color: '#3B4A66',
                        fontSize: '16px',
                      }}
                    >
                      {t('About Us')}
                    </a>
                  </li>
                  <li>
                    <a
                      href={link('/events')}
                      style={{
                        display: 'inline-block',
                        padding: '6px 0',
                        color: '#3B4A66',
                        fontSize: '16px',
                      }}
                    >
                      {t('Events')}
                    </a>
                  </li>
                  <li>
                    <a
                      href={link('/contact')}
                      style={{
                        display: 'inline-block',
                        padding: '6px 0',
                        color: '#3B4A66',
                        fontSize: '16px',
                      }}
                    >
                      {t('Contact')}
                    </a>
                  </li>
                  <li>
                    <a
                      href={link('/book')}
                      style={{
                        display: 'inline-block',
                        padding: '6px 0',
                        color: '#3B4A66',
                        fontSize: '16px',
                      }}
                    >
                      {t('Book a meeting')}
                    </a>
                  </li>
                  {link('https://www.linkedin.com/in/nairai/') ? (
                    <li>
                      <a
                        href={link('https://www.linkedin.com/in/nairai/')}
                        style={{
                          display: 'inline-block',
                          padding: '6px 0',
                          color: '#3B4A66',
                          fontSize: '16px',
                        }}
                      >
                        {t('LinkedIn')}
                      </a>
                    </li>
                  ) : null}
                  {link('https://www.instagram.com/naircorp') ? (
                    <li>
                      <a
                        href={link('https://www.instagram.com/naircorp')}
                        style={{
                          display: 'inline-block',
                          padding: '6px 0',
                          color: '#3B4A66',
                          fontSize: '16px',
                        }}
                      >
                        {t('Instagram')}
                      </a>
                    </li>
                  ) : null}
                  {link('https://www.youtube.com/@NAIRCORP') ? (
                    <li>
                      <a
                        href={link('https://www.youtube.com/@NAIRCORP')}
                        style={{
                          display: 'inline-block',
                          padding: '6px 0',
                          color: '#3B4A66',
                          fontSize: '16px',
                        }}
                      >
                        {t('YouTube')}
                      </a>
                    </li>
                  ) : null}
                </ul>
                <FooterExtraLinks />
              </div>
            </div>
            {this.context.site.newsletter ? (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))',
                  paddingRight: 'clamp(0px,calc(50vw - 450px),240px)',
                  gap: '14px 48px',
                  alignItems: 'center',
                  marginTop: '28px',
                  paddingTop: '24px',
                  borderTop: '1px solid #C5D5EF',
                }}
                data-form="newsletter"
              >
                <div>
                  <h3 style={{ font: '700 24px/1.3 Manrope,sans-serif', color: '#0D2A6B' }}>
                    {t('Useful ideas, once a month')}
                  </h3>
                  <p style={{ color: '#3B4A66', marginTop: '4px' }}>
                    {t('AI notes in plain language. Leave whenever you like.')}
                  </p>
                </div>
                <div>
                  {view.nf ? (
                    <form
                      onSubmit={view.nGo}
                      noValidate
                      style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}
                    >
                      <input
                        type="email"
                        name="news"
                        autoComplete="email"
                        aria-label="Your email"
                        placeholder="Your email"
                        value={view.nv}
                        onChange={view.nS}
                        style={{ flex: '1 1 220px' }}
                      />
                      <button type="submit" className="btn red">
                        {t('Sign up')}
                      </button>
                    </form>
                  ) : null}
                  <p role="status" style={css(`font-weight:500;color:${view.nC}`)}>
                    {view.nM}
                  </p>
                </div>
              </div>
            ) : null}
            <div
              className="note"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '6px 24px',
                alignItems: 'center',
                marginTop: '18px',
                paddingTop: '10px',
                borderTop: '1px solid #C5D5EF',
              }}
            >
              <span>{t('© 2026 NAIR.AI')}</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 22px' }}>
                <button
                  type="button"
                  onClick={view.fT}
                  style={{ minHeight: '44px', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                >
                  {t('Terms & Conditions')}
                </button>
                <button
                  type="button"
                  onClick={view.fP}
                  style={{ minHeight: '44px', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                >
                  {t('Privacy')}
                </button>
                <button
                  type="button"
                  onClick={view.fC}
                  style={{ minHeight: '44px', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                >
                  {t('Cookie settings')}
                </button>
                <button
                  type="button"
                  onClick={view.fA}
                  style={{ minHeight: '44px', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                >
                  {t('Accessibility')}
                </button>
                <button
                  type="button"
                  onClick={view.fD}
                  style={{ minHeight: '44px', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                >
                  {t('AI disclaimer')}
                </button>
              </div>
            </div>
          </div>
        </div>
        <div>
          <SiteOverlays page={view.page} />
        </div>
      </footer>
    );
  }
}
