'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

export default class MaintenancePage extends React.Component {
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
    const view = this.values();
    const { t } = contentFor(this.context);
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
                    <path
                      d="M450 40L160 430H740Z"
                      fill="#EFF5FF"
                      style={{ animation: 'blink 3.4s ease-in-out infinite' }}
                    />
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
                      {t('503')}
                    </text>
                  </svg>
                </div>
                <h1 className="h1">{t('We are polishing the torch')}</h1>
                <p className="lead" style={{ margin: '16px auto 26px', maxWidth: '560px' }}>
                  {t(
                    'The site is having planned maintenance and will be back soon. You can still write to info@nair.ai.',
                  )}
                </p>
                <div className="row" style={{ justifyContent: 'center' }}>
                  <button type="button" className="btn red" onClick={view.re}>
                    {t('Try again')}
                  </button>
                </div>
              </div>
            </section>
          </PageSections>
        </main>
        <div>
          <SiteFooter page="503, planned maintenance" />
        </div>
      </div>
    );
  }
}
