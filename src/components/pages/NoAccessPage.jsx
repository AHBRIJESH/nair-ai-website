'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

export default class NoAccessPage extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = {};
  }

  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return { re: () => location.reload() };
  }

  render() {
    const { t, link } = contentFor(this.context);
    return (
      <div className="pg">
        <div>
          <SiteHeader active="" />
        </div>
        <main>
          <PageSections>
            <section className="top" style={{ paddingBottom: '110px', textAlign: 'center' }}>
              <div className="w">
                <div style={{ height: '430px', overflow: 'hidden' }}>
                  <svg width="100%" height="430" viewBox="0 0 900 430" aria-hidden="true">
                    <path d="M450 40L160 430H740Z" fill="#EFF5FF" />
                    <path d="M300 110V430" stroke="#C5D5EF" strokeWidth="5" />
                    <path d="M350 110V430" stroke="#C5D5EF" strokeWidth="5" />
                    <path d="M400 110V430" stroke="#C5D5EF" strokeWidth="5" />
                    <path d="M450 110V430" stroke="#C5D5EF" strokeWidth="5" />
                    <path d="M500 110V430" stroke="#C5D5EF" strokeWidth="5" />
                    <path d="M550 110V430" stroke="#C5D5EF" strokeWidth="5" />
                    <path d="M600 110V430" stroke="#C5D5EF" strokeWidth="5" />
                    <circle
                      cx="450"
                      cy="40"
                      r="18"
                      fill="#E30613"
                      stroke="#E30613"
                      strokeWidth="4"
                      style={{ animation: 'pulse 2.6s infinite', transformOrigin: '450px 40px' }}
                    />
                    <text
                      x="450"
                      y="350"
                      textAnchor="middle"
                      fontFamily="Manrope,sans-serif"
                      fontWeight="800"
                      fontSize="270"
                      letterSpacing="-16"
                      fill="#102B54"
                    >
                      {t('403')}
                    </text>
                  </svg>
                </div>
                <h1 className="h1">{t('This room is for the team')}</h1>
                <p className="lead" style={{ margin: '16px auto 26px', maxWidth: '560px' }}>
                  {t('Your account does not open this page. Ask an administrator if you need access.')}
                </p>
                <div className="row" style={{ justifyContent: 'center' }}>
                  <a className="btn red" href={link('/')}>
                    {t('Go to the home page')}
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
                    {t('Ask for access')}
                  </a>
                </div>
              </div>
            </section>
          </PageSections>
        </main>
        <div>
          <SiteFooter page="403, no access" />
        </div>
      </div>
    );
  }
}
