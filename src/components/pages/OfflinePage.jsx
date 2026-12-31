'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

export default class OfflinePage extends React.Component {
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
                      fill="none"
                      stroke="#C5D5EF"
                      strokeWidth="3"
                      strokeDasharray="6 12"
                    />
                    <circle cx="450" cy="40" r="18" fill="#fff" stroke="#9FB3D3" strokeWidth="4" />
                    <text
                      x="450"
                      y="330"
                      textAnchor="middle"
                      fontFamily="Manrope,sans-serif"
                      fontWeight="800"
                      fontSize="150"
                      letterSpacing="-6"
                      fill="#102B54"
                    >
                      {t('Offline')}
                    </text>
                  </svg>
                </div>
                <h1 className="h1">{t('No connection right now')}</h1>
                <p className="lead" style={{ margin: '16px auto 26px', maxWidth: '560px' }}>
                  {t(
                    'Check your Wi-Fi or mobile data. This page will work again as soon as you are connected.',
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
          <SiteFooter page="Offline" />
        </div>
      </div>
    );
  }
}
