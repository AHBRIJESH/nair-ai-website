'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const C = [
  [
    'Healthcare',
    'Patient intake and prior authorization',
    'Administrative workload, prior authorization delays and incomplete documentation.',
    'AI-assisted document processing, prior authorization support, patient intake and automated follow-ups.',
    'Reduced administrative workload, faster processing and improved staff productivity.',
    '/assets/ind-healthcare.webp',
    '/industries/healthcare',
    3,
  ],
  [
    'Finance',
    'Invoice processing and reconciliation',
    'Time-consuming financial document reviews, invoice discrepancies and manual reconciliation.',
    'Intelligent document analysis, transaction anomaly detection and automated reconciliation.',
    'Improved accuracy, faster financial reviews and reduced operational costs.',
    '/assets/ind-finance.webp',
    '/industries/finance',
    5,
  ],
  [
    'Insurance',
    'Claims processing',
    'Manual claims processing, incomplete submissions and lengthy document reviews.',
    'AI-assisted claims processing, policy analysis and missing-information detection.',
    'Faster claims handling, improved consistency and reduced manual effort.',
    '/assets/ind-insurance.webp',
    '/industries/insurance',
    4,
  ],
  [
    'Construction',
    'Estimation and quotation management',
    'Time-consuming estimation, quotation preparation, project documentation and site monitoring.',
    'AI-assisted estimation, document intelligence, quotation automation and computer vision for safety.',
    'Faster quotation preparation, improved cost visibility and enhanced safety oversight.',
    '/assets/ind-construction.webp',
    '/industries/construction',
    6,
  ],
  [
    'Retail',
    'Demand forecasting and inventory',
    'Inventory imbalances, unpredictable demand and delayed customer responses.',
    'Demand forecasting, inventory optimization and AI-powered customer service agents.',
    'Improved inventory management, customer engagement and operational efficiency.',
    '/assets/ind-retail.webp',
    '/industries/retail',
    4,
  ],
  [
    'Real Estate',
    'Lead management',
    'Delayed lead responses, repetitive property enquiries and extensive paperwork.',
    'AI virtual assistants, lead qualification, automated follow-ups and document analysis.',
    'Faster lead engagement, improved sales productivity and streamlined transactions.',
    '/assets/ind-real-estate.webp',
    '/industries/real-estate',
    7,
  ],
  [
    'Manufacturing',
    'Quality inspection',
    'Equipment downtime, inconsistent quality inspections and production inefficiencies.',
    'Predictive maintenance, computer vision-based quality inspection and production analytics.',
    'Reduced downtime, improved quality control and better resource utilization.',
    '/assets/ind-manufacturing.webp',
    '/industries/manufacturing',
    5,
  ],
  [
    'Logistics',
    'Shipment management',
    'Manual shipment tracking, inefficient scheduling and delivery delays.',
    'Intelligent scheduling, route optimization, shipment monitoring and automated notifications.',
    'Improved delivery efficiency, reduced administrative effort and better visibility.',
    '/assets/ind-logistics.webp',
    '/industries/logistics',
    3,
  ],
  [
    'Oil & Gas',
    'Predictive maintenance and safety',
    'Equipment reliability, workplace safety and complex operational reporting.',
    'Predictive analytics, equipment monitoring, computer vision and automated reporting.',
    'Improved asset reliability, safety oversight and operational planning.',
    '/assets/ind-oil-gas.webp',
    '/industries/oil-gas',
    8,
  ],
  [
    'Education',
    'Learning and workforce development',
    'Repetitive administrative tasks, inconsistent training and limited personalized learning.',
    'AI-powered learning assistants, customized e-learning, automated assessments and progress tracking.',
    'Improved learning experiences, reduced administrative workload and greater training access.',
    '/assets/ind-education.webp',
    '/industries/education',
    4,
  ],
  [
    'Every industry',
    '24/7 virtual assistant',
    'Enquiries arrive when nobody is at the desk.',
    'An assistant answers approved questions, captures the lead and proposes a time.',
    'No enquiry waits until morning.',
    '/assets/svc-agents.webp',
    '/services/agents',
    0,
  ],
  [
    'Every industry',
    'Knowledge assistant',
    'Staff cannot find the right policy.',
    'Search approved documents and return the answer with its source.',
    'Less time searching, fewer wrong versions.',
    '/assets/svc-custom.webp',
    '/services/custom-ai',
    0,
  ],
  [
    'Every industry',
    'Email and follow-up automation',
    'Replies are late and follow-ups are forgotten.',
    'Sort incoming email, draft replies, assign tasks and track reminders.',
    'Nothing slips through.',
    '/assets/svc-agents.webp',
    '/services/agents',
    0,
  ],
  [
    'Every industry',
    'Data protection checks',
    'Sensitive details end up in the wrong tool.',
    'Detect private information, mask it and ask a person to approve.',
    'Safer daily use of AI.',
    '/assets/svc-governance.webp',
    '/services/governance',
    0,
  ],
];

export default class AiInActionPage extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { f: 'All', c: 0, p: 0 };
  }

  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      ...(() => {
        const F = ['All', ...new Set(C.map((c) => c[0]))],
          L = C.map((c, i) => [c, i]).filter((x) => state.f === 'All' || x[0][0] === state.f),
          c = C[state.c],
          P = [
            ['The challenge', c[2], '#102B54'],
            ['How AI helps', c[3], '#1D4FD0'],
            ['What could improve', c[4], '#C40511'],
          ][state.p];
        return {
          fl: F.map((n) => ({
            n,
            cls: 'pill' + (n === state.f ? ' on' : ''),
            go: () => update({ f: n, p: 0, c: n === 'All' ? 0 : C.findIndex((x) => x[0] === n) }),
          })),
          ls: L.map(([x, i]) => ({
            t: x[1],
            i: x[0],
            img: x[5],
            on: i === state.c,
            bg: i === state.c ? '#E3EDFD' : 'transparent',
            go: () => update({ c: i, p: 0 }),
          })),
          img: c[5],
          ind: c[0],
          ttl: c[1],
          ph: P[0],
          pt: P[1],
          pc: P[2],
          st: state.p,
          mv: (e) => update({ p: +e.target.value }),
          url: c[6],
        };
      })(),
    };
  }

  render() {
    const view = this.values();
    const { t, img, link } = contentFor(this.context);
    return (
      <div className="pg">
        <div>
          <SiteHeader active="AI in Action" />
        </div>
        <main>
          <PageSections>
            <section className="top">
              <div className="w two" style={{ alignItems: 'end' }}>
                <h1 className="h1">{t('See what AI can do for your business')}</h1>
                <p className="lead">
                  {t(
                    'Fourteen everyday business problems. Choose one, then slide from the challenge to the benefit.',
                  )}
                </p>
              </div>
            </section>
            <section className="sec" style={{ paddingTop: '44px' }}>
              <div className="w">
                <div className="scr">
                  <div className="row" style={{ flexWrap: 'nowrap', paddingBottom: '12px' }}>
                    {(view.fl || []).map((f, i) => (
                      <button
                        key={i}
                        type="button"
                        className={f.cls}
                        style={{ whiteSpace: 'nowrap' }}
                        onClick={f.go}
                      >
                        {t(f.n)}
                      </button>
                    ))}
                  </div>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,380px),1fr))',
                    gap: '34px',
                    marginTop: '22px',
                    alignItems: 'start',
                  }}
                >
                  <div style={{ maxHeight: '660px', overflow: 'auto', paddingRight: '8px' }}>
                    {(view.ls || []).map((c, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={c.go}
                        aria-pressed={c.on}
                        style={css(
                          `display:grid;grid-template-columns:84px minmax(0,1fr);gap:16px;align-items:center;width:100%;padding:12px;border-radius:18px;background:${c.bg};transition:background .3s`,
                        )}
                      >
                        <img
                          src={img(c.img)}
                          alt=""
                          style={{ width: '84px', height: '70px', objectFit: 'cover', borderRadius: '12px' }}
                        />
                        <span>
                          <b style={{ font: '700 18px/1.3 Manrope,sans-serif' }}>{t(c.t)}</b>
                          <span className="note" style={{ display: 'block' }}>
                            {t(c.i)}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                  <div
                    style={{
                      gridColumn: 'span 1',
                      position: 'relative',
                      minHeight: '660px',
                      borderRadius: '30px',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={img(view.img)}
                      alt=""
                      style={{
                        position: 'absolute',
                        inset: '0',
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                    <div
                      className="card"
                      style={{
                        position: 'absolute',
                        left: '20px',
                        right: '20px',
                        bottom: '20px',
                        padding: '26px',
                      }}
                    >
                      <p className="note">{t(view.ind)}</p>
                      <h2 className="h3" style={{ fontSize: '27px' }}>
                        {t(view.ttl)}
                      </h2>
                      <div style={{ minHeight: '142px', marginTop: '14px' }} aria-live="polite">
                        <b style={css(`font:700 18px/1.4 Manrope,sans-serif;color:${view.pc}`)}>
                          {t(view.ph)}
                        </b>
                        <p style={{ marginTop: '4px', color: '#3B4A66' }}>{t(view.pt)}</p>
                      </div>
                      <label className="f">
                        <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span>{t('Challenge')}</span>
                          <span>{t('Solution')}</span>
                          <span>{t('Benefit')}</span>
                        </span>
                        <input
                          type="range"
                          min="0"
                          max="2"
                          step="1"
                          value={view.st}
                          onInput={view.mv}
                          onChange={view.mv}
                          aria-label="Move from challenge to benefit"
                        />
                      </label>
                      <div className="row" style={{ marginTop: '14px' }}>
                        <a className="btn red" href={link('/book')}>
                          {t('Request a Personalized Demo')}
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
                        <a className="go" href={link(view.url)}>
                          {t('Read more')}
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
                    </div>
                  </div>
                </div>
                <p className="note" style={{ marginTop: '22px' }}>
                  {t(
                    'These examples illustrate how AI can be applied to common business challenges. Actual results depend on organizational requirements, data quality, existing systems, and implementation scope.',
                  )}
                </p>
              </div>
            </section>
            <section className="sec" style={{ paddingTop: '20px' }}>
              <div
                className="w"
                style={{
                  position: 'relative',
                  borderRadius: '36px',
                  overflow: 'hidden',
                  minHeight: '430px',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <div className="par" style={{ position: 'absolute', inset: '0' }}>
                  <img
                    className="fit"
                    src={img('/assets/book-midtown.webp')}
                    alt="Midtown Manhattan skyline on a clear day"
                  />
                </div>
                <div
                  style={{
                    position: 'absolute',
                    inset: '0',
                    background:
                      'linear-gradient(90deg,rgba(255,255,255,.97),rgba(255,255,255,.88) 55%,rgba(255,255,255,.1))',
                  }}
                />
                <div style={{ position: 'relative', padding: 'clamp(30px,5vw,64px)', maxWidth: '680px' }}>
                  <h2 className="h2">{t('Imagine what AI could do for your business')}</h2>
                  <p className="lead" style={{ margin: '18px 0 28px' }}>
                    {t(
                      'Tell us about your business challenges, and let us explore how a customized AI solution could help.',
                    )}
                  </p>
                  <div className="row">
                    <a className="btn red" href={link('/book')}>
                      {t('Book a Free AI Assessment')}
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
                      {t('Talk to an AI Expert')}
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </PageSections>
        </main>
        <div>
          <SiteFooter page="AI in action" />
        </div>
      </div>
    );
  }
}
