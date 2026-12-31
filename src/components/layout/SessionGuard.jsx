'use client';

import React from 'react';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

export default class SessionGuard extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { n: 0 };
  }
  componentDidMount() {
    this.z = Date.now();
    this.hit = () => {
      if (!this.state.n) this.z = Date.now();
    };
    for (const e of ['pointerdown', 'keydown', 'scroll']) addEventListener(e, this.hit, { passive: true });
    this.iv = setInterval(() => {
      const i = Date.now() - this.z;
      if (i >= 9e5) {
        clearInterval(this.iv);
        location.href = '/session-expired';
      } else if (i >= 84e4) this.setState({ n: Math.ceil((9e5 - i) / 1000) });
    }, 1000);
  }
  componentWillUnmount() {
    clearInterval(this.iv);
    for (const e of ['pointerdown', 'keydown', 'scroll']) removeEventListener(e, this.hit);
  }
  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      w: state.n > 0,
      n: state.n,
      cls: 'scrim',
      stay: () => {
        this.z = Date.now();
        update({ n: 0 });
      },
    };
  }

  render() {
    const view = this.values();
    const { t, link } = contentFor(this.context, 'global');
    return (
      <div className="pg" style={{ background: 'transparent', minHeight: '0' }}>
        {view.w ? (
          <div className={view.cls}>
            <section
              role="alertdialog"
              aria-label="Session about to end"
              className="card"
              style={{ width: 'min(480px,100%)', padding: '30px' }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#102B54"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3.500 2" />
              </svg>
              <h2 className="h3" style={{ fontSize: '28px', marginTop: '12px' }}>
                {t('Are you still there?')}
              </h2>
              <p className="lead" style={{ marginTop: '8px' }}>
                {t('For safety, you will be signed out in') + ' '}
                {view.n}
                {' ' + t('seconds. Your work is saved.')}
              </p>
              <div className="row" style={{ marginTop: '22px' }}>
                <button type="button" className="btn red" onClick={view.stay}>
                  {t('Stay signed in')}
                </button>
                <a className="btn line" href={link('/session-expired')}>
                  {t('Sign out')}
                </a>
              </div>
            </section>
          </div>
        ) : null}
      </div>
    );
  }
}
