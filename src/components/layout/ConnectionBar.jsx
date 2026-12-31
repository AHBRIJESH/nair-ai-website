'use client';

import React from 'react';
import { css } from '@/lib/css';

export default class ConnectionBar extends React.Component {
  constructor(props) {
    super(props);
    this.state = { m: '' };
  }
  componentDidMount() {
    this.a = () => this.setState({ m: 'off' });
    this.b = () => {
      this.setState({ m: 'back' });
      this.ti = setTimeout(() => this.setState({ m: '' }), 4000);
    };
    addEventListener('offline', this.a);
    addEventListener('online', this.b);
    if (!navigator.onLine) this.a();
    else {
      const c = navigator.connection;
      if (c && /2g/.test(c.effectiveType || '')) {
        this.setState({ m: 'slow' });
        this.ti = setTimeout(() => this.setState({ m: '' }), 6000);
      }
    }
  }
  componentWillUnmount() {
    removeEventListener('offline', this.a);
    removeEventListener('online', this.b);
    clearTimeout(this.ti);
  }
  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      ...(() => {
        const f = this.props.show,
          m = f || state.m;
        return {
          sh: !!m,
          cls: f ? 'fade' : 'fix fade',
          st: f ? '' : 'left:50%;top:112px;transform:translateX(-50%);width:min(560px,calc(100vw - 32px))',
          off: m === 'off',
          slow: m === 'slow',
          back: m === 'back',
          t: { off: 'You are offline.', slow: 'Slow connection.', back: 'You are back online.' }[m] || '',
          d:
            {
              off: 'You can keep reading. Forms will wait until you reconnect.',
              slow: 'Pictures may take a moment to appear.',
              back: 'Everything is working again.',
            }[m] || '',
        };
      })(),
    };
  }

  render() {
    const view = this.values();
    return (
      <div className="pg" style={{ background: 'transparent', minHeight: '0' }}>
        {view.sh ? (
          <div className={view.cls} role="status" style={css(view.st)}>
            <div className="msg card" style={{ alignItems: 'center', padding: '14px 18px' }}>
              {view.off ? (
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
                  <path d="M3 3l18 18M8.500 6.600A6 6 0 0 1 17.700 11 4 4 0 0 1 20.500 16M16 18H7a4 4 0 0 1-.8-7.900" />
                </svg>
              ) : null}
              {view.slow ? <span className="spin d" /> : null}
              {view.back ? (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1D4FD0"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M8 12.300l2.700 2.700L16 9.500" />
                </svg>
              ) : null}
              <span>
                <b>{view.t}</b> {view.d}
              </span>
            </div>
          </div>
        ) : null}
      </div>
    );
  }
}
