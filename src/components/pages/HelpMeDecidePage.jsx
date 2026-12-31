'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const Q = [
    [
      'What would help most right now?',
      [
        ['Knowing where to start', [3, 0, 0, 0, 0]],
        ['Answers from our own documents', [0, 3, 0, 0, 0]],
        ['Less repetitive work', [0, 0, 3, 0, 0]],
        ['Safer use of AI', [0, 0, 0, 3, 0]],
        ['A more confident team', [0, 0, 0, 0, 3]],
      ],
    ],
    [
      'How does your team use AI today?',
      [
        ['Not at all', [2, 0, 0, 0, 1]],
        ['A few people, without rules', [0, 0, 0, 3, 1]],
        ['Every day, with clear rules', [0, 2, 2, 0, 0]],
        ['We bought tools that nobody uses', [1, 0, 0, 0, 3]],
      ],
    ],
    [
      'Where does the time go?',
      [
        ['Typing and copying', [0, 1, 2, 0, 0]],
        ['Searching for information', [0, 3, 0, 0, 0]],
        ['Answering customers', [0, 0, 3, 0, 0]],
        ['We are not sure', [3, 0, 0, 0, 0]],
      ],
    ],
    [
      'What must not go wrong?',
      [
        ['Private data gets out', [0, 0, 0, 3, 0]],
        ['The cost runs away', [2, 0, 0, 0, 0]],
        ['Answers are wrong', [0, 1, 0, 2, 0]],
        ['People feel replaced', [0, 0, 0, 0, 3]],
      ],
    ],
  ],
  SV = [
    ['AI Consulting & Strategy', '/services/consulting'],
    ['Custom AI Solutions', '/services/custom-ai'],
    ['AI Agents & Automation', '/services/agents'],
    ['AI Governance & Security', '/services/governance'],
    ['AI Training & Adoption', '/services/training'],
  ],
  WY = [
    'A short plan comes first. You will know what to do, what it may cost and what to leave alone.',
    'Your information is the starting point. An assistant can find answers and show where they came from.',
    'Your work repeats, so an agent can prepare it. Your people keep the final word.',
    'AI is already around you. Clear rules and safeguards let everyone use it with confidence.',
    'The tools are not the problem. Short, practical lessons will make them useful.',
  ];

export default class HelpMeDecidePage extends React.Component {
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
          sc = [0, 1, 2, 3, 4].map((i) => state.a.reduce((x, a, q) => x + Q[q][1][a][1][i], 0)),
          or = [0, 1, 2, 3, 4].sort(
            (a, b) =>
              sc[b] - sc[a] ||
              (Q[0][1][state.a[0]] || [0, []])[1][b] - (Q[0][1][state.a[0]] || [0, []])[1][a],
          ),
          t = or[0],
          q = Q[Math.min(n, 3)],
          done = n === 4;
        return {
          ask: !done,
          res: done,
          num: n + 1,
          big: done ? '✓' : n + '/4',
          qt: q[0],
          os: q[1].map((o, i) => ({ n: o[0], go: () => update({ a: [...state.a, i] }) })),
          can: n > 0,
          back: () => update({ a: state.a.slice(0, -1) }),
          again: () => update({ a: [] }),
          sn: SV[t][0],
          su: SV[t][1],
          sw: WY[t],
          s2: SV[or[1]][0],
          u2: SV[or[1]][1],
          ...Object.fromEntries(
            [0, 1, 2, 3, 4].flatMap((i) => {
              const on = n > 0 && i === t;
              return [
                ['w' + i, done && !on ? 3 : 8 + sc[i] * 6],
                ['h' + i, 6 + sc[i] * 3 + 'px'],
                ['c' + i, on ? '#E30613' : sc[i] ? '#2563EB' : '#BFD0EA'],
                ['k' + i, on ? '#C40511' : done ? '#52617C' : '#06142E'],
                ['f' + i, on ? '800' : '600'],
                ['z' + i, on],
              ];
            }),
          ),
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
          <SiteHeader active="Services" />
        </div>
        <main>
          <PageSections>
            <section className="top pearl" style={{ paddingBottom: '80px' }}>
              <div className="w">
                <div className="two" style={{ alignItems: 'end' }}>
                  <h1 className="h1">{t('Not sure? Let the answers flow')}</h1>
                  <p className="lead" style={{ maxWidth: '460px' }}>
                    {t('Four small questions. Every answer sends more current to the service that fits.')}
                  </p>
                </div>
                <div
                  className="card"
                  style={{ marginTop: '30px', padding: 'clamp(22px,3vw,40px)' }}
                  aria-live="polite"
                >
                  {view.ask ? (
                    <div>
                      <p className="note">
                        {t('Question') + ' '}
                        {t(view.num)}
                        {' ' + t('of 4')}
                      </p>
                      <h2 className="h2" style={{ fontSize: 'clamp(26px,3vw,40px)', marginTop: '4px' }}>
                        {t(view.qt)}
                      </h2>
                      <div className="row" style={{ marginTop: '22px', gap: '12px' }}>
                        {(view.os || []).map((o, i) => (
                          <button
                            key={i}
                            type="button"
                            className="pill lift"
                            style={{ minHeight: '58px', fontSize: '17px', borderRadius: '16px' }}
                            onClick={o.go}
                          >
                            {t(o.n)}
                          </button>
                        ))}
                      </div>
                      {view.can ? (
                        <button
                          type="button"
                          className="go"
                          style={{ marginTop: '12px' }}
                          onClick={view.back}
                        >
                          {t('Previous question')}
                        </button>
                      ) : null}
                    </div>
                  ) : null}
                  {view.res ? (
                    <div className="fade two" style={{ gap: '34px', alignItems: 'center' }}>
                      <div>
                        <p className="note">{t('Your answers point to')}</p>
                        <h2
                          className="h2"
                          style={{ fontSize: 'clamp(30px,3.600vw,48px)', color: '#C40511', marginTop: '4px' }}
                        >
                          {t(view.sn)}
                        </h2>
                        <p className="lead" style={{ marginTop: '12px' }}>
                          {t(view.sw)}
                        </p>
                      </div>
                      <div>
                        <p style={{ fontWeight: '600' }}>
                          {t('Also worth a look:')}{' '}
                          <a href={link(view.u2)} style={{ color: '#1D4FD0', textDecoration: 'underline' }}>
                            {t(view.s2)}
                          </a>
                        </p>
                        <div className="row" style={{ marginTop: '18px' }}>
                          <a className="btn red" href={link(view.su)}>
                            {t('See this service')}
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
                            {t('Talk it through')}
                          </a>
                        </div>
                        <button
                          type="button"
                          className="go"
                          style={{ marginTop: '8px' }}
                          onClick={view.again}
                        >
                          {t('Start again')}
                        </button>
                        <p className="note">{t('A first suggestion, based only on these four answers.')}</p>
                      </div>
                    </div>
                  ) : null}
                </div>
                <div
                  className="hide-m"
                  style={{
                    position: 'relative',
                    height: 'clamp(330px,38vh,480px)',
                    width: '100%',
                    marginTop: '30px',
                  }}
                >
                  <svg
                    viewBox="0 0 1000 560"
                    preserveAspectRatio="none"
                    width="100%"
                    height="100%"
                    role="img"
                    aria-label="Five streams, one for each service. The widest fits your answers best."
                    style={{ position: 'absolute', inset: '0' }}
                  >
                    <path
                      d="M20 280C330 280 420 60 760 60"
                      fill="none"
                      stroke={view.c0}
                      strokeWidth={view.w0}
                      strokeLinecap="round"
                      style={{ transition: 'stroke-width .8s cubic-bezier(.2,.9,.3,1.2),stroke .5s' }}
                    />
                    <path
                      d="M20 280C330 280 420 170 760 170"
                      fill="none"
                      stroke={view.c1}
                      strokeWidth={view.w1}
                      strokeLinecap="round"
                      style={{ transition: 'stroke-width .8s cubic-bezier(.2,.9,.3,1.2),stroke .5s' }}
                    />
                    <path
                      d="M20 280C330 280 420 280 760 280"
                      fill="none"
                      stroke={view.c2}
                      strokeWidth={view.w2}
                      strokeLinecap="round"
                      style={{ transition: 'stroke-width .8s cubic-bezier(.2,.9,.3,1.2),stroke .5s' }}
                    />
                    <path
                      d="M20 280C330 280 420 390 760 390"
                      fill="none"
                      stroke={view.c3}
                      strokeWidth={view.w3}
                      strokeLinecap="round"
                      style={{ transition: 'stroke-width .8s cubic-bezier(.2,.9,.3,1.2),stroke .5s' }}
                    />
                    <path
                      d="M20 280C330 280 420 500 760 500"
                      fill="none"
                      stroke={view.c4}
                      strokeWidth={view.w4}
                      strokeLinecap="round"
                      style={{ transition: 'stroke-width .8s cubic-bezier(.2,.9,.3,1.2),stroke .5s' }}
                    />
                    {view.z0 ? (
                      <circle r="7" fill="#fff">
                        <animateMotion
                          dur="1.8s"
                          repeatCount="indefinite"
                          path="M20 280C330 280 420 60 760 60"
                        />
                      </circle>
                    ) : null}
                    {view.z1 ? (
                      <circle r="7" fill="#fff">
                        <animateMotion
                          dur="1.8s"
                          repeatCount="indefinite"
                          path="M20 280C330 280 420 170 760 170"
                        />
                      </circle>
                    ) : null}
                    {view.z2 ? (
                      <circle r="7" fill="#fff">
                        <animateMotion
                          dur="1.8s"
                          repeatCount="indefinite"
                          path="M20 280C330 280 420 280 760 280"
                        />
                      </circle>
                    ) : null}
                    {view.z3 ? (
                      <circle r="7" fill="#fff">
                        <animateMotion
                          dur="1.8s"
                          repeatCount="indefinite"
                          path="M20 280C330 280 420 390 760 390"
                        />
                      </circle>
                    ) : null}
                    {view.z4 ? (
                      <circle r="7" fill="#fff">
                        <animateMotion
                          dur="1.8s"
                          repeatCount="indefinite"
                          path="M20 280C330 280 420 500 760 500"
                        />
                      </circle>
                    ) : null}
                  </svg>
                  <div
                    style={{
                      position: 'absolute',
                      left: '0',
                      top: '50%',
                      transform: 'translate(-10%,-50%)',
                      width: '92px',
                      height: '92px',
                      borderRadius: '50%',
                      background: '#102B54',
                      color: '#fff',
                      display: 'grid',
                      placeItems: 'center',
                      font: '800 34px/1 Manrope,sans-serif',
                      boxShadow: '0 20px 40px -16px rgba(6,20,46,.6)',
                    }}
                  >
                    {t(view.big)}
                  </div>
                  <a
                    href={link('/services/consulting')}
                    style={css(
                      `position:absolute;left:80%;top:10.7%;transform:translateY(-50%);width:20%;font:${view.f0} clamp(15px,1.500vw,21px)/1.25 Manrope,sans-serif;color:${view.k0};transition:color .5s`,
                    )}
                  >
                    {t('AI Consulting & Strategy')}
                  </a>
                  <a
                    href={link('/services/custom-ai')}
                    style={css(
                      `position:absolute;left:80%;top:30.4%;transform:translateY(-50%);width:20%;font:${view.f1} clamp(15px,1.500vw,21px)/1.25 Manrope,sans-serif;color:${view.k1};transition:color .5s`,
                    )}
                  >
                    {t('Custom AI Solutions')}
                  </a>
                  <a
                    href={link('/services/agents')}
                    style={css(
                      `position:absolute;left:80%;top:50.0%;transform:translateY(-50%);width:20%;font:${view.f2} clamp(15px,1.500vw,21px)/1.25 Manrope,sans-serif;color:${view.k2};transition:color .5s`,
                    )}
                  >
                    {t('AI Agents & Automation')}
                  </a>
                  <a
                    href={link('/services/governance')}
                    style={css(
                      `position:absolute;left:80%;top:69.6%;transform:translateY(-50%);width:20%;font:${view.f3} clamp(15px,1.500vw,21px)/1.25 Manrope,sans-serif;color:${view.k3};transition:color .5s`,
                    )}
                  >
                    {t('AI Governance & Security')}
                  </a>
                  <a
                    href={link('/services/training')}
                    style={css(
                      `position:absolute;left:80%;top:89.3%;transform:translateY(-50%);width:20%;font:${view.f4} clamp(15px,1.500vw,21px)/1.25 Manrope,sans-serif;color:${view.k4};transition:color .5s`,
                    )}
                  >
                    {t('AI Training & Adoption')}
                  </a>
                </div>
                <div className="show-m">
                  <div style={{ display: 'grid', gap: '14px', marginTop: '28px' }}>
                    <div style={{ display: 'grid', gap: '5px' }}>
                      <span style={css(`font:${view.f0} 16px/1.3 Manrope,sans-serif;color:${view.k0}`)}>
                        {t('AI Consulting & Strategy')}
                      </span>
                      <span
                        style={css(
                          `display:block;height:${view.h0};border-radius:9px;background:${view.c0};transition:all .6s`,
                        )}
                      />
                    </div>
                    <div style={{ display: 'grid', gap: '5px' }}>
                      <span style={css(`font:${view.f1} 16px/1.3 Manrope,sans-serif;color:${view.k1}`)}>
                        {t('Custom AI Solutions')}
                      </span>
                      <span
                        style={css(
                          `display:block;height:${view.h1};border-radius:9px;background:${view.c1};transition:all .6s`,
                        )}
                      />
                    </div>
                    <div style={{ display: 'grid', gap: '5px' }}>
                      <span style={css(`font:${view.f2} 16px/1.3 Manrope,sans-serif;color:${view.k2}`)}>
                        {t('AI Agents & Automation')}
                      </span>
                      <span
                        style={css(
                          `display:block;height:${view.h2};border-radius:9px;background:${view.c2};transition:all .6s`,
                        )}
                      />
                    </div>
                    <div style={{ display: 'grid', gap: '5px' }}>
                      <span style={css(`font:${view.f3} 16px/1.3 Manrope,sans-serif;color:${view.k3}`)}>
                        {t('AI Governance & Security')}
                      </span>
                      <span
                        style={css(
                          `display:block;height:${view.h3};border-radius:9px;background:${view.c3};transition:all .6s`,
                        )}
                      />
                    </div>
                    <div style={{ display: 'grid', gap: '5px' }}>
                      <span style={css(`font:${view.f4} 16px/1.3 Manrope,sans-serif;color:${view.k4}`)}>
                        {t('AI Training & Adoption')}
                      </span>
                      <span
                        style={css(
                          `display:block;height:${view.h4};border-radius:9px;background:${view.c4};transition:all .6s`,
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </PageSections>
        </main>
        <div>
          <SiteFooter page="Help me decide" />
        </div>
      </div>
    );
  }
}
