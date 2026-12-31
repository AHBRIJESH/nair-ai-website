'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import storage from '@/lib/client/storage';
import { submit } from '@/lib/client/api';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const Q = [
    [
      'Which work takes the most time right now?',
      [
        ['Answering customers', 'agents'],
        ['Handling documents', 'custom-ai'],
        ['Finding information', 'custom-ai'],
        ['Planning and forecasting', 'consulting'],
      ],
    ],
    [
      'How often does that task repeat?',
      [
        ['Many times a day', 3],
        ['A few times a week', 2],
        ['Monthly or less', 1],
      ],
    ],
    [
      'Can someone check whether the result is right?',
      [
        ['Yes, easily', 3],
        ['With some effort', 2],
        ['Not really', 1],
      ],
    ],
    [
      'Where does the information live?',
      [
        ['In one or two systems', 3],
        ['Across many tools', 2],
        ['Mostly on paper', 1],
      ],
    ],
    [
      'Does your team use AI today?',
      [
        ['Yes, with clear rules', 3],
        ['Yes, without rules', 1],
        ['Not yet', 2],
      ],
    ],
    [
      'How soon would you like to start?',
      [
        ['This month', 3],
        ['This quarter', 2],
        ['Just exploring', 1],
      ],
    ],
  ],
  SV = {
    consulting: ['AI Consulting & Strategy', '/services/consulting'],
    'custom-ai': ['Custom AI Solutions', '/services/custom-ai'],
    agents: ['AI Agents & Automation', '/services/agents'],
    governance: ['AI Governance & Security', '/services/governance'],
    training: ['AI Training & Adoption', '/services/training'],
  };

export default class AssessmentPage extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { a: [] };
  }

  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      ...(() => {
        const n = state.a.length,
          q = Q[Math.min(n, 5)],
          sc = state.a.slice(1).reduce((x, y) => x + y, 0),
          rules = state.a[4] === 1,
          sv = n === 6 ? (rules ? 'governance' : state.a[0]) : 'consulting',
          lv = sc >= 13 ? 0 : sc >= 9 ? 1 : 2;
        return {
          ask: n < 6,
          res: n === 6,
          num: n + 1,
          qt: q[0],
          os: q[1].map((o) => ({
            n: o[0],
            go: () => {
              const A = [...state.a, o[1]];
              this.ab = [...(this.ab || []).slice(0, state.a.length), o[0]];
              if (A.length === 6) {
                const n = A.slice(1).reduce((x, y) => x + y, 0);
                submit('/api/assessments', {
                  name: (storage.get('visitor', null) || {}).name,
                  score: n,
                  result:
                    n >= 13
                      ? 'You are ready for a pilot'
                      : n >= 9
                        ? 'You are nearly ready'
                        : 'A little preparation will pay off',
                  answers: this.ab,
                }).catch(() => {});
              }
              update({ a: A });
            },
          })),
          canB: n > 0,
          back: () => update({ a: state.a.slice(0, -1) }),
          again: () => update({ a: [] }),
          big: n < 6 ? n + '/6' : ['Ready', 'Nearly', 'Prepare'][lv],
          ...Object.fromEntries(
            [0, 1, 2, 3, 4, 5].flatMap((i) => [
              ['r' + i, i < n ? 205 : 130],
              ['c' + i, i < n ? (i === n - 1 ? '#E30613' : '#102B54') : '#BFD0EA'],
            ]),
          ),
          rt: ['You are ready for a pilot', 'You are nearly ready', 'A little preparation will pay off'][lv],
          rd: [
            'Your task repeats often, the result can be checked, and the information is within reach. A small pilot makes sense.',
            'The idea is good. Agree who checks the results and bring the information together first.',
            'Begin by describing one task clearly and gathering its documents. You will learn a lot before spending anything.',
          ][lv],
          sn: SV[sv][0],
          su: SV[sv][1],
          tip: rules
            ? 'Your team already uses AI without rules, so clear guidelines come first.'
            : 'It matches the work that takes most of your time.',
        };
      })(),
    };
  }

  render() {
    const view = this.values();
    const { t, link } = contentFor(this.context);
    return (
      <div className="pg">
        <div>
          <SiteHeader active="Resources" />
        </div>
        <main>
          <PageSections>
            <section className="top pearl" style={{ paddingBottom: '110px', minHeight: '900px' }}>
              <div className="w two">
                <div style={{ textAlign: 'center' }}>
                  <svg
                    width="100%"
                    viewBox="0 0 440 240"
                    role="img"
                    aria-label="A crown that gains a ray with every answer"
                    style={{ maxWidth: '560px', margin: '0 auto' }}
                  >
                    <path
                      d={`M-13 -92L13 -92L0 -${view.r0}Z`}
                      transform="translate(220 230) rotate(-75)"
                      fill={view.c0}
                      style={{ transition: 'fill .4s' }}
                    />
                    <path
                      d={`M-13 -92L13 -92L0 -${view.r1}Z`}
                      transform="translate(220 230) rotate(-45)"
                      fill={view.c1}
                      style={{ transition: 'fill .4s' }}
                    />
                    <path
                      d={`M-13 -92L13 -92L0 -${view.r2}Z`}
                      transform="translate(220 230) rotate(-15)"
                      fill={view.c2}
                      style={{ transition: 'fill .4s' }}
                    />
                    <path
                      d={`M-13 -92L13 -92L0 -${view.r3}Z`}
                      transform="translate(220 230) rotate(15)"
                      fill={view.c3}
                      style={{ transition: 'fill .4s' }}
                    />
                    <path
                      d={`M-13 -92L13 -92L0 -${view.r4}Z`}
                      transform="translate(220 230) rotate(45)"
                      fill={view.c4}
                      style={{ transition: 'fill .4s' }}
                    />
                    <path
                      d={`M-13 -92L13 -92L0 -${view.r5}Z`}
                      transform="translate(220 230) rotate(75)"
                      fill={view.c5}
                      style={{ transition: 'fill .4s' }}
                    />
                    <path
                      d="M136 236V230A84 84 0 0 1 304 230V236Z"
                      fill="#fff"
                      stroke="#102B54"
                      strokeWidth="3"
                    />
                    <text
                      x="220"
                      y="212"
                      textAnchor="middle"
                      fontFamily="Manrope,sans-serif"
                      fontWeight="800"
                      fontSize="42"
                      fill="#06142E"
                    >
                      {t(view.big)}
                    </text>
                  </svg>
                  <h1 className="h1" style={{ fontSize: 'clamp(34px,3.8vw,54px)', marginTop: '26px' }}>
                    {t('Is your business ready for AI?')}
                  </h1>
                  <p className="lead" style={{ maxWidth: '440px', margin: '14px auto 0' }}>
                    {t(
                      'Six short questions. Every answer adds a ray, and you finish with a first recommendation.',
                    )}
                  </p>
                </div>
                <div className="card" style={{ padding: 'clamp(24px,3vw,40px)', minHeight: '500px' }}>
                  {view.ask ? (
                    <div>
                      <p className="note">
                        {t('Question') + ' '}
                        {t(view.num)}
                        {' ' + t('of 6')}
                      </p>
                      <h2 className="h2" style={{ fontSize: '34px', marginTop: '8px' }}>
                        {t(view.qt)}
                      </h2>
                      <div style={{ display: 'grid', gap: '12px', marginTop: '26px' }}>
                        {(view.os || []).map((o, i) => (
                          <button
                            key={i}
                            type="button"
                            className="pill lift"
                            style={{ minHeight: '64px', fontSize: '18px', borderRadius: '16px' }}
                            onClick={o.go}
                          >
                            {t(o.n)}
                          </button>
                        ))}
                      </div>
                      {view.canB ? (
                        <button
                          type="button"
                          className="go"
                          style={{ marginTop: '14px' }}
                          onClick={view.back}
                        >
                          {t('Previous question')}
                        </button>
                      ) : null}
                    </div>
                  ) : null}
                  {view.res ? (
                    <div className="fade">
                      <h2 className="h2" style={{ fontSize: '38px' }}>
                        {t(view.rt)}
                      </h2>
                      <p className="lead" style={{ marginTop: '14px' }}>
                        {t(view.rd)}
                      </p>
                      <div
                        style={{
                          background: '#EFF5FF',
                          borderRadius: '18px',
                          padding: '20px',
                          marginTop: '20px',
                        }}
                      >
                        <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                          {t('Start with') + ' '}
                          {t(view.sn)}
                        </b>
                        <p style={{ marginTop: '6px', color: '#3B4A66' }}>{t(view.tip)}</p>
                        <a className="go" href={link(view.su)}>
                          {t('See the service')}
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
                      <div className="row" style={{ marginTop: '22px' }}>
                        <a className="btn red" href={link('/book')}>
                          {t('Go through it with a person')}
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
                        <button type="button" className="btn line" onClick={view.again}>
                          {t('Start again')}
                        </button>
                      </div>
                      <p className="note" style={{ marginTop: '16px' }}>
                        {t('A preliminary, illustrative recommendation based only on your six answers.')}
                      </p>
                    </div>
                  ) : null}
                </div>
              </div>
            </section>
            <section className="sec">
              <div className="w">
                <h2 className="h2">{t('What your answers tell us')}</h2>
                <div style={{ marginTop: '36px' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))',
                      gap: '30px 40px',
                    }}
                  >
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Repetition')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Work that repeats often is where AI returns the most time.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Checking')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('If a person can check the result, a pilot is safer.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Information')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Tidy, current documents matter more than clever tools.')}
                      </p>
                    </div>
                    <div className="rv" style={{ borderTop: '2px solid #102B54', paddingTop: '18px' }}>
                      <h3 className="h3">{t('Rules')}</h3>
                      <p style={{ color: '#3B4A66', marginTop: '6px' }}>
                        {t('Clear guidelines let your team begin with confidence.')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </PageSections>
        </main>
        <div>
          <SiteFooter page="AI readiness assessment" />
        </div>
      </div>
    );
  }
}
