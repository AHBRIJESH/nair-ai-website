'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

export default class ServerErrorPage extends React.Component {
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
                    <path
                      d="M450 40L385 128L520 150L372 196L560 236L318 262L640 330L236 330L690 430H740L450 40Z"
                      fill="#EFF5FF"
                    />
                    <path
                      d="M450 40L160 430M450 40L740 430"
                      stroke="#C5D5EF"
                      strokeWidth="3"
                      strokeDasharray="14 16"
                      fill="none"
                    />
                    <circle cx="450" cy="40" r="18" fill="#fff" stroke="#9FB3D3" strokeWidth="4" />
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
                      {t('500')}
                    </text>
                  </svg>
                </div>
                <h1 className="h1">{t('Something broke on our side')}</h1>
                <p className="lead" style={{ margin: '16px auto 26px', maxWidth: '560px' }}>
                  {t('It is not you. Our team has a record of it. Please try again in a minute.')}
                </p>
                <div className="row" style={{ justifyContent: 'center' }}>
                  <button type="button" className="btn red" onClick={view.re}>
                    {t('Try again')}
                  </button>
                  <a className="btn line" href={link('/')}>
                    {t('Go to the home page')}
                  </a>
                  <a className="btn line" href={link('/contact')}>
                    {t('Tell us what happened')}
                  </a>
                </div>
              </div>
            </section>
          </PageSections>
        </main>
        <div>
          <SiteFooter page="500, something broke" />
        </div>
      </div>
    );
  }
}
