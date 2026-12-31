'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

export default class TooManyRequestsPage extends React.Component {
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
                    <path d="M450 40L380 430H520Z" fill="#DCE8FC" />
                    <path d="M450 40L160 430H740Z" fill="#EFF5FF" opacity=".6" />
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
                      {t('429')}
                    </text>
                  </svg>
                </div>
                <h1 className="h1">{t('One moment, please')}</h1>
                <p className="lead" style={{ margin: '16px auto 26px', maxWidth: '560px' }}>
                  {t('We received many requests from you in a short time. Wait a minute, then try again.')}
                </p>
                <div className="row" style={{ justifyContent: 'center' }}>
                  <button type="button" className="btn red" onClick={view.re}>
                    {t('Try again')}
                  </button>
                  <a className="btn line" href={link('/')}>
                    {t('Go to the home page')}
                  </a>
                </div>
              </div>
            </section>
          </PageSections>
        </main>
        <div>
          <SiteFooter page="429, too many requests" />
        </div>
      </div>
    );
  }
}
