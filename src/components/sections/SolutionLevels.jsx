'use client';

import React from 'react';
import { calm } from '@/lib/client/motion';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

export default class SolutionLevels extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = {};
  }
  to(id, e) {
    const t = document.getElementById(id);
    if (!t || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    history.replaceState(null, '', '#' + id);
    t.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
  }
  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      go0: (e) => this.to('essential', e),
      go1: (e) => this.to('professional', e),
      go2: (e) => this.to('enterprise', e),
    };
  }

  render() {
    const view = this.values();
    const { t, link } = contentFor(this.context);
    return (
      <div className="pg" style={{ minHeight: '0', background: 'transparent' }}>
        <div className="w slw">
          <div className="slc s0">
            <div className="slu">
              <svg className="lsun " width="104" height="58" viewBox="-75 -84 150 84" aria-hidden="true">
                <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(-75.0)" fill="#0D2A6B" />
                <path d="M-6.500 -34L6.500 -34L0 -82Z" transform="rotate(0.0)" fill="#E30613" />
                <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(75.0)" fill="#0D2A6B" />
                <path d="M-26 0a26 26 0 0 1 52 0z" fill="#0D2A6B" />
              </svg>
            </div>
            <div className="slb">
              <h3>{t('Essential')}</h3>
              <p className="slt">{t('Start your AI journey')}</p>
              <ul>
                <li>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.600"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: 'none', marginTop: '3px' }}
                  >
                    <path d="M4 12.500l5.500 5.500L20 7" />
                  </svg>
                  <span>{t('AI readiness assessment')}</span>
                </li>
                <li>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.600"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: 'none', marginTop: '3px' }}
                  >
                    <path d="M4 12.500l5.500 5.500L20 7" />
                  </svg>
                  <span>{t('Foundational AI solutions')}</span>
                </li>
                <li>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.600"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: 'none', marginTop: '3px' }}
                  >
                    <path d="M4 12.500l5.500 5.500L20 7" />
                  </svg>
                  <span>{t('Basic workflow automation')}</span>
                </li>
                <li>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.600"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: 'none', marginTop: '3px' }}
                  >
                    <path d="M4 12.500l5.500 5.500L20 7" />
                  </svg>
                  <span>{t('AI awareness training')}</span>
                </li>
              </ul>
              <a className="slx" href={link('/solutions#essential')} onClick={view.go0}>
                {t('Explore Essential')}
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
              <div
                className="lph"
                role="img"
                aria-label="A small shop front"
                style={{ backgroundImage: 'url(/assets/lvl-shop.webp)', backgroundPosition: '50% 100%' }}
              />
            </div>
          </div>
          <div className="slc s1">
            <div className="slu">
              <svg className="lsun " width="132" height="74" viewBox="-75 -84 150 84" aria-hidden="true">
                <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(-75.0)" fill="#0D2A6B" />
                <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(-37.5)" fill="#0D2A6B" />
                <path d="M-6.500 -34L6.500 -34L0 -82Z" transform="rotate(0.0)" fill="#E30613" />
                <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(37.5)" fill="#0D2A6B" />
                <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(75.0)" fill="#0D2A6B" />
                <path d="M-26 0a26 26 0 0 1 52 0z" fill="#0D2A6B" />
              </svg>
            </div>
            <div className="slb">
              <h3>{t('Professional')}</h3>
              <p className="slt">{t('Accelerate your AI transformation')}</p>
              <ul>
                <li>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.600"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: 'none', marginTop: '3px' }}
                  >
                    <path d="M4 12.500l5.500 5.500L20 7" />
                  </svg>
                  <span>{t('Customized AI solutions')}</span>
                </li>
                <li>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.600"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: 'none', marginTop: '3px' }}
                  >
                    <path d="M4 12.500l5.500 5.500L20 7" />
                  </svg>
                  <span>{t('AI agents and intelligent automation')}</span>
                </li>
                <li>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.600"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: 'none', marginTop: '3px' }}
                  >
                    <path d="M4 12.500l5.500 5.500L20 7" />
                  </svg>
                  <span>{t('Business systems integration')}</span>
                </li>
                <li>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.600"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: 'none', marginTop: '3px' }}
                  >
                    <path d="M4 12.500l5.500 5.500L20 7" />
                  </svg>
                  <span>{t('AI governance and workforce training')}</span>
                </li>
              </ul>
              <a className="slx" href={link('/solutions#professional')} onClick={view.go1}>
                {t('Explore Professional')}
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
              <div
                className="lph"
                role="img"
                aria-label="A glass office building"
                style={{ backgroundImage: 'url(/assets/lvl-office.webp)', backgroundPosition: '60% 100%' }}
              />
            </div>
          </div>
          <div className="slc s2">
            <div className="slu">
              <svg className="lsun " width="176" height="99" viewBox="-75 -84 150 84" aria-hidden="true">
                <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(-75.0)" fill="#0D2A6B" />
                <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(-56.2)" fill="#0D2A6B" />
                <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(-37.5)" fill="#0D2A6B" />
                <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(-18.8)" fill="#0D2A6B" />
                <path d="M-6.500 -34L6.500 -34L0 -82Z" transform="rotate(0.0)" fill="#E30613" />
                <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(18.8)" fill="#0D2A6B" />
                <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(37.5)" fill="#0D2A6B" />
                <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(56.2)" fill="#0D2A6B" />
                <path d="M-6.500 -34L6.500 -34L0 -72Z" transform="rotate(75.0)" fill="#0D2A6B" />
                <path d="M-26 0a26 26 0 0 1 52 0z" fill="#0D2A6B" />
              </svg>
            </div>
            <div className="slb">
              <h3>{t('Enterprise')}</h3>
              <p className="slt">{t('Transform your business at scale')}</p>
              <ul>
                <li>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.600"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: 'none', marginTop: '3px' }}
                  >
                    <path d="M4 12.500l5.500 5.500L20 7" />
                  </svg>
                  <span>{t('Enterprise-grade AI architecture')}</span>
                </li>
                <li>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.600"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: 'none', marginTop: '3px' }}
                  >
                    <path d="M4 12.500l5.500 5.500L20 7" />
                  </svg>
                  <span>{t('Advanced multi-agent solutions')}</span>
                </li>
                <li>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.600"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: 'none', marginTop: '3px' }}
                  >
                    <path d="M4 12.500l5.500 5.500L20 7" />
                  </svg>
                  <span>{t('Custom integrations')}</span>
                </li>
                <li>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.600"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: 'none', marginTop: '3px' }}
                  >
                    <path d="M4 12.500l5.500 5.500L20 7" />
                  </svg>
                  <span>{t('Comprehensive governance and support')}</span>
                </li>
              </ul>
              <a className="slx" href={link('/solutions#enterprise')} onClick={view.go2}>
                {t('Explore Enterprise')}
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
              <div
                className="lph"
                role="img"
                aria-label="New York City at night"
                style={{ backgroundImage: 'url(/assets/city-night.webp)', backgroundPosition: '44% 100%' }}
              />
            </div>
          </div>
        </div>
        <div className="slf">
          <p className="w">
            {t(
              'Flexible, scalable AI solutions designed to meet your business needs, wherever you are in your AI journey.',
            )}
          </p>
          <div className="w slz">
            <p>
              {t(
                'Every quotation is prepared for your business. Begin at one level and move up when you are ready.',
              )}
            </p>
            <div className="row">
              <a className="btn red" href={link('/contact?for=proposal')}>
                {t('Request a Proposal')}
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
              <a className="btn line" href={link('/book')}>
                {t('Book a Free AI Assessment')}
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
