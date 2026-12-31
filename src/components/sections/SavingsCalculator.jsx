'use client';

import React from 'react';
import storage from '@/lib/client/storage';
import { submit, newId } from '@/lib/client/api';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

export default class SavingsCalculator extends React.Component {
  static contextType = SiteContext;
  constructor(props, context) {
    super(props, context);
    this.state = { t: 100, a: 20, b: 5, c: 40, w: 48, ...context.site.calc };
  }
  componentDidUpdate(p, o) {
    if (o && o !== this.state) {
      clearTimeout(this.tl);
      this.tl = setTimeout(() => {
        if (/[?&]cms=/.test(location.search)) return;
        const state = this.state;
        this.sid = this.sid || newId('E');
        submit('/api/estimates', {
          id: this.sid,
          name: (storage.get('visitor', null) || {}).name,
          values: { t: state.t, a: state.a, b: state.b, c: state.c, w: state.w },
        }).catch(() => {});
      }, 2500);
    }
  }
  componentWillUnmount() {
    clearTimeout(this.tl);
  }
  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      ...(() => {
        const A = (state.t * state.a) / 60,
          B = (state.t * state.b) / 60,
          h = Math.max(0, A - B),
          y = Math.round(h * state.w),
          m = Math.max(A, B),
          f = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 1 }),
          L = { t: state.t, a: state.a, b: state.b, c: '$' + state.c, w: state.w },
          o = {};
        for (const k in L) {
          o[k] = state[k];
          o[k + 'L'] = String(L[k]);
          o[k + 'S'] = (e) => update({ [k]: +e.target.value });
        }
        return {
          ...o,
          hrs: f(Math.round(h)),
          wA: (A / m) * 100 + '%',
          wB: (B / m) * 100 + '%',
          hA: f(A) + ' h',
          hB: f(B) + ' h',
          sum:
            h > 0
              ? 'That is ' +
                f(y) +
                ' hours a year, worth $' +
                f(y * state.c) +
                ' in staff time at the rate shown.'
              : 'At these numbers AI would not save time. That is useful to know before spending anything.',
        };
      })(),
    };
  }

  render() {
    const view = this.values();
    const { t, link } = contentFor(this.context);
    return (
      <div className="pg" style={{ background: 'transparent', minHeight: '0' }}>
        <div className="two" style={{ alignItems: 'start' }}>
          <div style={{ display: 'grid', gap: '24px' }}>
            <label style={{ display: 'block', font: '500 16px/1.5 Inter,sans-serif' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
                <span>{t('Tasks per week')}</span>
                <b style={{ font: '700 19px/1.3 Manrope,sans-serif' }}>{t(view.tL)}</b>
              </span>
              <input
                type="range"
                min="10"
                max="500"
                step="10"
                value={view.t}
                onInput={view.tS}
                onChange={view.tS}
                style={{ marginTop: '8px' }}
              />
            </label>
            <label style={{ display: 'block', font: '500 16px/1.5 Inter,sans-serif' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
                <span>{t('Minutes per task today')}</span>
                <b style={{ font: '700 19px/1.3 Manrope,sans-serif' }}>{t(view.aL)}</b>
              </span>
              <input
                type="range"
                min="2"
                max="60"
                step="1"
                value={view.a}
                onInput={view.aS}
                onChange={view.aS}
                style={{ marginTop: '8px' }}
              />
            </label>
            <label style={{ display: 'block', font: '500 16px/1.5 Inter,sans-serif' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
                <span>{t('Minutes per task with AI, including review')}</span>
                <b style={{ font: '700 19px/1.3 Manrope,sans-serif' }}>{t(view.bL)}</b>
              </span>
              <input
                type="range"
                min="1"
                max="60"
                step="1"
                value={view.b}
                onInput={view.bS}
                onChange={view.bS}
                style={{ marginTop: '8px' }}
              />
            </label>
            <label style={{ display: 'block', font: '500 16px/1.5 Inter,sans-serif' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
                <span>{t('Hourly staff cost, US dollars')}</span>
                <b style={{ font: '700 19px/1.3 Manrope,sans-serif' }}>{t(view.cL)}</b>
              </span>
              <input
                type="range"
                min="15"
                max="150"
                step="5"
                value={view.c}
                onInput={view.cS}
                onChange={view.cS}
                style={{ marginTop: '8px' }}
              />
            </label>
            <label style={{ display: 'block', font: '500 16px/1.5 Inter,sans-serif' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
                <span>{t('Working weeks per year')}</span>
                <b style={{ font: '700 19px/1.3 Manrope,sans-serif' }}>{t(view.wL)}</b>
              </span>
              <input
                type="range"
                min="20"
                max="52"
                step="1"
                value={view.w}
                onInput={view.wS}
                onChange={view.wS}
                style={{ marginTop: '8px' }}
              />
            </label>
          </div>
          <div aria-live="polite">
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '18px', flexWrap: 'wrap' }}>
              <span
                style={{
                  font: '800 clamp(110px,13vw,186px)/.9 Manrope,sans-serif',
                  letterSpacing: '-.05em',
                  color: '#102B54',
                }}
              >
                {t(view.hrs)}
              </span>
              <span
                style={{ font: '700 26px/1.3 Manrope,sans-serif', width: '190px', paddingBottom: '12px' }}
              >
                {t('hours back every week')}
              </span>
            </div>
            <div
              style={{ display: 'grid', gap: '14px', marginTop: '24px', fontWeight: '500', fontSize: '16px' }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '64px 1fr 74px',
                  gap: '14px',
                  alignItems: 'center',
                }}
              >
                <span>{t('Today')}</span>
                <span
                  style={css(
                    `height:18px;border-radius:6px;background:#A9BEE3;width:${view.wA};transition:width .3s`,
                  )}
                />
                <b style={{ fontWeight: '600' }}>{t(view.hA)}</b>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '64px 1fr 74px',
                  gap: '14px',
                  alignItems: 'center',
                }}
              >
                <span>{t('With AI')}</span>
                <span
                  style={css(
                    `height:18px;border-radius:6px;background:#2563EB;width:${view.wB};transition:width .3s`,
                  )}
                />
                <b style={{ fontWeight: '600' }}>{t(view.hB)}</b>
              </div>
            </div>
            <p style={{ font: '500 21px/1.5 Manrope,sans-serif', marginTop: '26px' }}>{t(view.sum)}</p>
            <div style={{ marginTop: '24px' }}>
              <a className="btn red" href={link('/book')}>
                {t('Check these numbers with us')}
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
            <p className="note" style={{ marginTop: '16px' }}>
              {t('Illustrative estimate. Actual savings depend on staffing, setup and ongoing costs.')}
            </p>
          </div>
        </div>
      </div>
    );
  }
}
