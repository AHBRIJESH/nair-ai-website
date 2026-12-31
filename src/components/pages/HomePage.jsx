'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import ServicePillars from '@/components/sections/ServicePillars';
import SolutionLevels from '@/components/sections/SolutionLevels';
import DayWithAi from '@/components/sections/DayWithAi';
import IndustryHall from '@/components/sections/IndustryHall';
import EvolutionRoadmap from '@/components/sections/EvolutionRoadmap';
import SavingsCalculator from '@/components/sections/SavingsCalculator';
import MeetingPicker from '@/components/sections/MeetingPicker';
import SiteFooter from '@/components/layout/SiteFooter';
import { calm } from '@/lib/client/motion';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const NEED = [
    [
      'Automate repetitive tasks',
      'agents',
      'Weekly report',
      [
        ['Data collected', '3 systems'],
        ['Draft written', '8:00 AM'],
        ['Waiting for', 'Your approval'],
      ],
      'Agents gather the numbers, write the draft and stop until someone approves it.',
    ],
    [
      'Improve customer service',
      'agents',
      'Message at 9:40 PM',
      [
        ['Caller', 'Needs a new quote'],
        ['Reply drafted', 'Yes'],
        ['Call back', 'Tuesday 10:00'],
      ],
      'Every enquiry is logged, answered with approved information and assigned to a person.',
    ],
    [
      'Process and analyze documents',
      'custom-ai',
      'Invoice 2041, Northside Supply',
      [
        ['Purchase order', '$1,200'],
        ['Invoice received', '$1,250'],
        ['Difference found', '$50'],
      ],
      'AI reads the document, compares it with your records and flags what a person should check.',
    ],
    [
      'Search company knowledge',
      'custom-ai',
      '“Can I carry over vacation?”',
      [
        ['Answer', 'Up to five days'],
        ['Source', 'PTO policy 4.2'],
        ['Effective', 'January 2026'],
      ],
      'Answers come from your approved documents, with the source shown every time.',
    ],
    [
      'Predict trends and business outcomes',
      'custom-ai',
      'Next month’s demand',
      [
        ['Umbrellas', 'Higher'],
        ['Sunglasses', 'Lower'],
        ['Reorder', 'Buyer to confirm'],
      ],
      'Forecasts show their assumptions so your team can question them.',
    ],
    [
      'Protect data and manage AI risks',
      'governance',
      'Client email submitted to AI',
      [
        ['Account number', 'Masked'],
        ['Tool', 'Approved'],
        ['Reviewer', 'Named'],
      ],
      'Rules, access limits and a named reviewer keep private information where it belongs.',
    ],
    [
      'Train employees on AI',
      'training',
      'Lesson: checking AI answers',
      [
        ['Names and dates', 'Check'],
        ['Numbers', 'Check'],
        ['Private details', 'Remove'],
      ],
      'Short, role-based lessons built around the work your people already do.',
    ],
    [
      'Assess my business’s AI readiness',
      'consulting',
      'Six questions',
      [
        ['Time needed', 'About 2 minutes'],
        ['Result', 'A first recommendation'],
        ['Cost', 'Free'],
      ],
      'Find out where to begin before you spend anything.',
    ],
  ],
  SN = {
    consulting: ['AI Consulting & Strategy', '/services/consulting'],
    'custom-ai': ['Custom AI Solutions', '/services/custom-ai'],
    agents: ['AI Agents & Automation', '/services/agents'],
    governance: ['AI Governance & Security', '/services/governance'],
    training: ['AI Training & Adoption', '/services/training'],
  };

export default class HomePage extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { n: 2, i: 0, lib: 1 };
  }
  componentDidMount() {
    this.go();
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.raf);
    this.dead = true;
  }
  async go() {
    const c = this.c;
    if (!c || calm()) return;
    const g = c.getContext('2d');
    let pts = null;
    try {
      const r = await fetch('/assets/liberty.webp');
      const b = await createImageBitmap(await r.blob());
      const w = 210,
        h = Math.round((w * b.height) / b.width),
        k = document.createElement('canvas');
      k.width = w;
      k.height = h;
      const x = k.getContext('2d');
      x.drawImage(b, 0, 0, w, h);
      const d = x.getImageData(0, 0, w, h).data,
        all = [];
      for (let i = 0; i < w * h; i++) if (d[i * 4 + 3] > 140) all.push(i);
      pts = [];
      for (let n = 0; n < 11000; n++) {
        const i = all[(Math.random() * all.length) | 0],
          a = Math.random() * 6.283,
          q = 220 + Math.random() * 620;
        pts.push([
          770 + ((i % w) / w) * 630,
          122 + (((i / w) | 0) / h) * 881,
          1085 + Math.cos(a) * q * 1.2,
          520 + Math.sin(a) * q * 0.75,
          d[i * 4],
          d[i * 4 + 1],
          d[i * 4 + 2],
          Math.random(),
        ]);
      }
    } catch (e) {
      pts = null;
    }
    if (this.dead) return;
    if (pts) this.setState({ lib: 0 });
    else pts = null;
    const t0 = performance.now();
    let shown = !pts;
    const step = (now) => {
      if (this.dead) return;
      const t = (now - t0) / 1000;
      g.clearRect(0, 0, 1440, 900);
      if (pts && t < 3.1) {
        const fade = t > 2.5 ? Math.max(0, 1 - (t - 2.5) / 0.6) : 1;
        for (const p of pts) {
          let k = Math.min(1, Math.max(0, (t - p[7] * 0.35 - (1 - p[1] / 1000) * 0.5) / 1.5));
          k = k * k * (3 - 2 * k);
          const s = (1 - k) * k * 60 * Math.sin(p[7] * 40),
            x = p[2] + (p[0] - p[2]) * k + s,
            y = p[3] + (p[1] - p[3]) * k;
          if (y > 900) continue;
          const ink = p[7] < 0.6 ? [16, 43, 84] : p[7] < 0.92 ? [37, 99, 235] : [227, 6, 19];
          g.fillStyle =
            'rgba(' +
            ((ink[0] + (p[4] - ink[0]) * k) | 0) +
            ',' +
            ((ink[1] + (p[5] - ink[1]) * k) | 0) +
            ',' +
            ((ink[2] + (p[6] - ink[2]) * k) | 0) +
            ',' +
            fade * (0.4 + 0.6 * k) +
            ')';
          const z = 1.4 + 1.9 * k;
          g.fillRect(x, y, z, z);
        }
        if (t > 2.3 && !shown) {
          shown = true;
          this.setState({ lib: 1 });
        }
      }
      if (!pts || t > 2.4)
        [
          [98, 618],
          [272, 585],
          [560, 610],
          [640, 640],
          [926, 392],
          [1100, 650],
          [1310, 620],
          [1450, 540],
        ].forEach((q, i) => {
          if (q[0] < 600) return;
          for (const o of [0, 0.5]) {
            const k = (t * 0.16 + i * 0.137 + o) % 1,
              a = 1 - k,
              mx = (852 + q[0]) / 2,
              my = Math.min(150, q[1]) - 10 + Math.abs(q[0] - 852) * 0.05;
            g.fillStyle = (i + o * 2) % 3 === 0 ? '#E30613' : '#2563EB';
            g.globalAlpha = Math.sin(k * 3.14);
            g.beginPath();
            g.arc(
              a * a * 852 + 2 * a * k * mx + k * k * q[0],
              a * a * 150 + 2 * a * k * my + k * k * q[1],
              3.4,
              0,
              7,
            );
            g.fill();
          }
        });
      g.globalAlpha = 1;
      this.raf = requestAnimationFrame(step);
    };
    this.raf = requestAnimationFrame(step);
  }
  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      cv: (el) => {
        this.c = el;
      },
      libO: state.lib,
      ...Object.fromEntries(
        NEED.flatMap((n, i) => {
          const on = i === state.n;
          return [
            ['n' + i, () => update({ n: i })],
            ['a' + i, on],
            ['w' + i, on ? 800 : 600],
            ['k' + i, on ? '#06142E' : '#4A5974'],
            ['p' + i, on ? '14px' : '0px'],
          ];
        }),
      ),
      nT: NEED[state.n][2],
      nR: NEED[state.n][3].map((r, i) => ({
        a: r[0],
        b: r[1],
        bg: i === 2 ? '#FDE9EA' : '#F3F7FE',
        c: i === 2 ? '#B10410' : '#06142E',
      })),
      nD: NEED[state.n][4],
      nS: SN[NEED[state.n][1]][0],
      nL: SN[NEED[state.n][1]][1],
      ...Object.fromEntries(
        [0, 1, 2, 3, 4].flatMap((k) => [
          ['i' + k, () => update({ i: k })],
          ['f' + k, k === state.i ? 4.4 : 1],
          ['x' + k, k === state.i],
          ['y' + k, k !== state.i],
        ]),
      ),
    };
  }

  render() {
    const view = this.values();
    const { t, img, link } = contentFor(this.context);
    return (
      <div className="pg z1">
        <div>
          <SiteHeader active="" />
        </div>
        <main>
          <div className="tight">
            <PageSections>
              <section className="hero" style={{ position: 'relative', height: '900px', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: '0' }}>
                  <img className="fit" src={img('/assets/sky.jpg')} alt="" />
                </div>
                <div
                  className="stage"
                  style={{
                    position: 'absolute',
                    top: '0',
                    height: '900px',
                    left: '50%',
                    width: '1440px',
                    marginLeft: '-720px',
                  }}
                >
                  <svg
                    width="1440"
                    height="900"
                    viewBox="0 0 1440 900"
                    aria-hidden="true"
                    style={{ position: 'absolute', inset: '0' }}
                  >
                    <circle cx="1082" cy="520" r="340" fill="#2563EB" opacity=".05" />
                    <circle
                      cx="1082"
                      cy="520"
                      r="340"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="1.5"
                      opacity=".35"
                    />
                    <circle
                      cx="1082"
                      cy="520"
                      r="372"
                      fill="none"
                      stroke="#102B54"
                      strokeDasharray="2 10"
                      opacity=".45"
                    />
                    <path
                      d="M852 150Q475 178 98 618"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="1.2"
                      opacity=".4"
                    />
                    <circle cx="98" cy="618" r="3.5" fill="#102B54" />
                    <path
                      d="M852 150Q562 169 272 585"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="1.2"
                      opacity=".4"
                    />
                    <circle cx="272" cy="585" r="3.5" fill="#102B54" />
                    <path
                      d="M852 150Q706 155 560 610"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="1.2"
                      opacity=".4"
                    />
                    <circle cx="560" cy="610" r="3.5" fill="#102B54" />
                    <path
                      d="M852 150Q746 151 640 640"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="1.2"
                      opacity=".4"
                    />
                    <circle cx="640" cy="640" r="3.5" fill="#102B54" />
                    <path
                      d="M852 150Q889 144 926 392"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="1.2"
                      opacity=".4"
                    />
                    <circle cx="926" cy="392" r="3.5" fill="#102B54" />
                    <path
                      d="M852 150Q976 152 1100 650"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="1.2"
                      opacity=".4"
                    />
                    <circle cx="1100" cy="650" r="3.5" fill="#102B54" />
                    <path
                      d="M852 150Q1081 163 1310 620"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="1.2"
                      opacity=".4"
                    />
                    <circle cx="1310" cy="620" r="3.5" fill="#102B54" />
                    <path
                      d="M852 150Q1151 170 1450 540"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="1.2"
                      opacity=".4"
                    />
                    <circle cx="1450" cy="540" r="3.5" fill="#102B54" />
                  </svg>
                </div>
                <div
                  className="veil"
                  style={{
                    position: 'absolute',
                    inset: '0',
                    background:
                      'linear-gradient(90deg,rgba(255,255,255,.95),rgba(255,255,255,.84) 34%,rgba(255,255,255,0) 64%)',
                  }}
                />
                <div
                  className="stage"
                  style={{
                    position: 'absolute',
                    top: '0',
                    height: '900px',
                    left: '50%',
                    width: '1440px',
                    marginLeft: '-720px',
                  }}
                >
                  <img
                    src={img('/assets/liberty.webp')}
                    alt="The Statue of Liberty raising its torch"
                    style={css(
                      `position:absolute;left:770px;top:122px;width:630px;height:881px;max-width:none;opacity:${view.libO};transition:opacity .5s`,
                    )}
                  />
                  <canvas
                    ref={view.cv}
                    width="1440"
                    height="900"
                    aria-hidden="true"
                    style={{ position: 'absolute', inset: '0', pointerEvents: 'none' }}
                  />
                </div>
                <div
                  style={{
                    position: 'absolute',
                    inset: 'auto 0 0',
                    height: '150px',
                    background: 'linear-gradient(180deg,rgba(255,255,255,0),#fff)',
                  }}
                />
                <div className="w" style={{ position: 'relative', paddingTop: 'clamp(170px,27vh,250px)' }}>
                  <h1 className="h0">{t('AI for All.')}</h1>
                  <p
                    style={{
                      font: '600 clamp(20px,1.8vw,26px)/1.35 Manrope,sans-serif',
                      color: '#102B54',
                      marginTop: '18px',
                    }}
                  >
                    {t('Practical AI solutions for businesses of every size.')}
                  </p>
                  <p className="lead" style={{ maxWidth: '520px', marginTop: '16px' }}>
                    {t(
                      'Automate repetitive tasks, reduce operational costs, and empower your workforce with customized, affordable, and responsible AI solutions.',
                    )}
                  </p>
                  <div className="row" style={{ marginTop: '30px' }}>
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
                    <a className="btn line" href={link('/ai-in-action')}>
                      {t('See AI in Action')}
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
              </section>
              <div style={{ paddingTop: 'clamp(56px,4vw,60px)' }}>
                <div>
                  <ServicePillars />
                </div>
              </div>
              <section className="sec" style={{ paddingBottom: '0' }}>
                <div className="w">
                  <div className="two" style={{ alignItems: 'end' }}>
                    <h2 className="h2">{t('AI Solutions for Every Business')}</h2>
                    <p className="lead" style={{ maxWidth: '460px' }}>
                      {t('Choose the right level of AI transformation for your business.')}
                    </p>
                  </div>
                </div>
                <div>
                  <SolutionLevels />
                </div>
              </section>
              <section className="sec pearl">
                <div className="w two">
                  <div>
                    <h2 className="h2">{t('What would you like to do?')}</h2>
                    <div style={{ marginTop: '26px' }}>
                      <button
                        type="button"
                        onClick={view.n0}
                        onMouseEnter={view.n0}
                        aria-pressed={view.a0}
                        style={css(
                          `display:flex;justify-content:space-between;align-items:center;gap:16px;width:100%;min-height:62px;padding:10px 0;border-bottom:1px solid #C5D5EF;font:${view.w0} 25px/1.3 Manrope,sans-serif;color:${view.k0};transition:padding .3s;padding-left:${view.p0}`,
                        )}
                      >
                        {t('Automate repetitive tasks')}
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
                      </button>
                      <button
                        type="button"
                        onClick={view.n1}
                        onMouseEnter={view.n1}
                        aria-pressed={view.a1}
                        style={css(
                          `display:flex;justify-content:space-between;align-items:center;gap:16px;width:100%;min-height:62px;padding:10px 0;border-bottom:1px solid #C5D5EF;font:${view.w1} 25px/1.3 Manrope,sans-serif;color:${view.k1};transition:padding .3s;padding-left:${view.p1}`,
                        )}
                      >
                        {t('Improve customer service')}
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
                      </button>
                      <button
                        type="button"
                        onClick={view.n2}
                        onMouseEnter={view.n2}
                        aria-pressed={view.a2}
                        style={css(
                          `display:flex;justify-content:space-between;align-items:center;gap:16px;width:100%;min-height:62px;padding:10px 0;border-bottom:1px solid #C5D5EF;font:${view.w2} 25px/1.3 Manrope,sans-serif;color:${view.k2};transition:padding .3s;padding-left:${view.p2}`,
                        )}
                      >
                        {t('Process and analyze documents')}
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
                      </button>
                      <button
                        type="button"
                        onClick={view.n3}
                        onMouseEnter={view.n3}
                        aria-pressed={view.a3}
                        style={css(
                          `display:flex;justify-content:space-between;align-items:center;gap:16px;width:100%;min-height:62px;padding:10px 0;border-bottom:1px solid #C5D5EF;font:${view.w3} 25px/1.3 Manrope,sans-serif;color:${view.k3};transition:padding .3s;padding-left:${view.p3}`,
                        )}
                      >
                        {t('Search company knowledge')}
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
                      </button>
                      <button
                        type="button"
                        onClick={view.n4}
                        onMouseEnter={view.n4}
                        aria-pressed={view.a4}
                        style={css(
                          `display:flex;justify-content:space-between;align-items:center;gap:16px;width:100%;min-height:62px;padding:10px 0;border-bottom:1px solid #C5D5EF;font:${view.w4} 25px/1.3 Manrope,sans-serif;color:${view.k4};transition:padding .3s;padding-left:${view.p4}`,
                        )}
                      >
                        {t('Predict trends and business outcomes')}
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
                      </button>
                      <button
                        type="button"
                        onClick={view.n5}
                        onMouseEnter={view.n5}
                        aria-pressed={view.a5}
                        style={css(
                          `display:flex;justify-content:space-between;align-items:center;gap:16px;width:100%;min-height:62px;padding:10px 0;border-bottom:1px solid #C5D5EF;font:${view.w5} 25px/1.3 Manrope,sans-serif;color:${view.k5};transition:padding .3s;padding-left:${view.p5}`,
                        )}
                      >
                        {t('Protect data and manage AI risks')}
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
                      </button>
                      <button
                        type="button"
                        onClick={view.n6}
                        onMouseEnter={view.n6}
                        aria-pressed={view.a6}
                        style={css(
                          `display:flex;justify-content:space-between;align-items:center;gap:16px;width:100%;min-height:62px;padding:10px 0;border-bottom:1px solid #C5D5EF;font:${view.w6} 25px/1.3 Manrope,sans-serif;color:${view.k6};transition:padding .3s;padding-left:${view.p6}`,
                        )}
                      >
                        {t('Train employees on AI')}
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
                      </button>
                      <button
                        type="button"
                        onClick={view.n7}
                        onMouseEnter={view.n7}
                        aria-pressed={view.a7}
                        style={css(
                          `display:flex;justify-content:space-between;align-items:center;gap:16px;width:100%;min-height:62px;padding:10px 0;border-bottom:1px solid #C5D5EF;font:${view.w7} 25px/1.3 Manrope,sans-serif;color:${view.k7};transition:padding .3s;padding-left:${view.p7}`,
                        )}
                      >
                        {t('Assess my business’s AI readiness')}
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
                      </button>
                    </div>
                  </div>
                  <div aria-live="polite">
                    <div className="card" style={{ padding: '28px' }}>
                      <b style={{ font: '700 17px/1.4 Manrope,sans-serif' }}>{t(view.nT)}</b>
                      {(view.nR || []).map((r, i) => (
                        <div
                          key={i}
                          className="fade"
                          style={css(
                            `display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:58px;padding:8px 18px;border-radius:12px;margin-top:10px;background:${r.bg};color:${r.c}`,
                          )}
                        >
                          <span style={{ fontWeight: '500' }}>{t(r.a)}</span>
                          <b style={{ font: '700 21px/1.3 Manrope,sans-serif', textAlign: 'right' }}>
                            {t(r.b)}
                          </b>
                        </div>
                      ))}
                      <p className="note" style={{ marginTop: '16px' }}>
                        {t('Fictional example.')}
                      </p>
                    </div>
                    <h3 className="h3" style={{ fontSize: '28px', marginTop: '30px' }}>
                      {t(view.nS)}
                      {' ' + t('can help')}
                    </h3>
                    <p className="lead" style={{ margin: '8px 0 10px' }}>
                      {t(view.nD)}
                    </p>
                    <a className="go" href={link(view.nL)}>
                      {t('See how it works')}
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
              </section>
              <div>
                <DayWithAi />
              </div>
              <section className="sec">
                <div className="w two" style={{ alignItems: 'end' }}>
                  <h2 className="h2">{t('AI in action, industry by industry')}</h2>
                  <p className="lead" style={{ maxWidth: '440px' }}>
                    {t(
                      'Real business challenges, and how AI could help. Point to an industry to see its challenge. Click to open it.',
                    )}
                  </p>
                </div>
                <div style={{ marginTop: '42px' }}>
                  <div>
                    <IndustryHall />
                  </div>
                </div>
                <div className="w">
                  <p className="note" style={{ marginTop: '20px' }}>
                    {t(
                      'These examples illustrate potential AI applications. Actual outcomes depend on each organization’s requirements, data and systems.',
                    )}
                  </p>
                </div>
              </section>
              <section style={{ position: 'relative', overflow: 'hidden' }}>
                <div
                  className="hide-s"
                  style={{
                    position: 'absolute',
                    top: '0',
                    bottom: '0',
                    right: '0',
                    width: '72%',
                    overflow: 'hidden',
                  }}
                >
                  <div className="par" style={{ height: '100%' }}>
                    <img
                      className="fit"
                      src={img('/assets/why-exec.webp')}
                      alt="Business people talking beside tall office windows"
                      style={{ objectPosition: '100% 50%' }}
                    />
                  </div>
                </div>
                <div
                  style={{
                    position: 'absolute',
                    inset: '0',
                    background: 'linear-gradient(90deg,#fff 44%,rgba(255,255,255,0) 66%)',
                  }}
                />
                <div className="w" style={{ position: 'relative', padding: '72px 0' }}>
                  <div style={{ maxWidth: '600px' }}>
                    <h2 className="h2">{t('Why choose NAIR.AI?')}</h2>
                    <div style={{ marginTop: '26px' }}>
                      <div className="rv" style={{ padding: '17px 0', borderBottom: '1px solid #C5D5EF' }}>
                        <h3 className="h3">{t('Experienced leadership')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '3px' }}>
                          {t(
                            'Guided by a founder with over 25 years of IT experience, including work at Deloitte and Weill Cornell Medicine.',
                          )}
                        </p>
                      </div>
                      <div className="rv" style={{ padding: '17px 0', borderBottom: '1px solid #C5D5EF' }}>
                        <h3 className="h3">{t('Affordable and scalable')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '3px' }}>
                          {t(
                            'Start with one small project. Add more only when the first one has proved its value.',
                          )}
                        </p>
                      </div>
                      <div className="rv" style={{ padding: '17px 0', borderBottom: '1px solid #C5D5EF' }}>
                        <h3 className="h3">{t('Customized for your business')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '3px' }}>
                          {t('Built around your documents, your rules and the software you already use.')}
                        </p>
                      </div>
                      <div className="rv" style={{ padding: '17px 0', borderBottom: '1px solid #C5D5EF' }}>
                        <h3 className="h3">{t('Responsible AI by design')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '3px' }}>
                          {t(
                            'Private details are protected, sources are shown and a person approves what matters.',
                          )}
                        </p>
                      </div>
                      <div className="rv" style={{ padding: '17px 0', borderBottom: '1px solid #C5D5EF' }}>
                        <h3 className="h3">{t('End-to-end support')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '3px' }}>
                          {t('One team from the first conversation to training, launch and improvement.')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              <section style={{ position: 'relative', overflow: 'hidden', background: '#EFF5FF' }}>
                <div
                  className="hide-s"
                  style={{
                    position: 'absolute',
                    top: '0',
                    bottom: '0',
                    right: '0',
                    width: '56%',
                    overflow: 'hidden',
                  }}
                >
                  <div className="par" style={{ height: '100%' }}>
                    <img
                      className="fit"
                      src={img('/assets/ai-network.webp')}
                      alt="Artist’s illustration of a connected AI model"
                    />
                  </div>
                </div>
                <div
                  style={{
                    position: 'absolute',
                    inset: '0',
                    background: 'linear-gradient(90deg,#EFF5FF 46%,rgba(239,245,255,0) 72%)',
                  }}
                />
                <div className="w" style={{ position: 'relative', padding: '62px 0' }}>
                  <div style={{ maxWidth: '600px' }}>
                    <h2 className="h2">{t('Your data stays yours')}</h2>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,250px),1fr))',
                        gap: '24px 34px',
                        marginTop: '28px',
                      }}
                    >
                      <div className="rv">
                        <h3 className="h3">{t('You decide what AI sees')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('We agree the documents and the limits before we build.')}
                        </p>
                      </div>
                      <div className="rv">
                        <h3 className="h3">{t('Private details are masked')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Names and account numbers can be hidden before a request is made.')}
                        </p>
                      </div>
                      <div className="rv">
                        <h3 className="h3">{t('Every answer has a source')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('People can check where it came from in one click.')}
                        </p>
                      </div>
                      <div className="rv">
                        <h3 className="h3">{t('A person approves')}</h3>
                        <p style={{ color: '#3B4A66', marginTop: '4px', fontSize: '16px' }}>
                          {t('Payments, promises and sensitive replies wait for your team.')}
                        </p>
                      </div>
                    </div>
                    <div style={{ marginTop: '20px' }}>
                      <a className="go" href={link('/services/governance')}>
                        {t('How we protect your data')}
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
              </section>
              <div>
                <EvolutionRoadmap />
              </div>
              <section className="sec" style={{ paddingBottom: '0' }}>
                <div className="w">
                  <h2 className="h2" style={{ maxWidth: '560px' }}>
                    {t('How we work, one floor at a time')}
                  </h2>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '12px',
                      alignItems: 'flex-end',
                      marginTop: '30px',
                    }}
                  >
                    <div
                      className="grow"
                      style={{
                        flex: '1 1 170px',
                        minHeight: '215px',
                        borderRadius: '18px 18px 0 0',
                        overflow: 'hidden',
                        background: 'linear-gradient(180deg,#D5E4FF,#fff)',
                      }}
                    >
                      <div style={{ height: '5px', background: '#102B54' }} />
                      <div style={{ padding: '20px' }}>
                        <b style={{ font: '800 44px/1.1 Manrope,sans-serif', color: '#102B54' }}>{t('1')}</b>
                        <h3 className="h3" style={{ marginTop: '10px' }}>
                          {t('Discover')}
                        </h3>
                        <p style={{ marginTop: '8px', fontSize: '15.5px', color: '#3B4A66' }}>
                          {t('Understand your business challenges and objectives.')}
                        </p>
                      </div>
                    </div>
                    <div
                      className="grow"
                      style={{
                        flex: '1 1 170px',
                        minHeight: '261px',
                        borderRadius: '18px 18px 0 0',
                        overflow: 'hidden',
                        background: 'linear-gradient(180deg,#D5E4FF,#fff)',
                      }}
                    >
                      <div style={{ height: '5px', background: '#102B54' }} />
                      <div style={{ padding: '20px' }}>
                        <b style={{ font: '800 44px/1.1 Manrope,sans-serif', color: '#102B54' }}>{t('2')}</b>
                        <h3 className="h3" style={{ marginTop: '10px' }}>
                          {t('Assess')}
                        </h3>
                        <p style={{ marginTop: '8px', fontSize: '15.5px', color: '#3B4A66' }}>
                          {t('Identify AI opportunities, feasibility, costs and potential returns.')}
                        </p>
                      </div>
                    </div>
                    <div
                      className="grow"
                      style={{
                        flex: '1 1 170px',
                        minHeight: '307px',
                        borderRadius: '18px 18px 0 0',
                        overflow: 'hidden',
                        background: 'linear-gradient(180deg,#D5E4FF,#fff)',
                      }}
                    >
                      <div style={{ height: '5px', background: '#102B54' }} />
                      <div style={{ padding: '20px' }}>
                        <b style={{ font: '800 44px/1.1 Manrope,sans-serif', color: '#102B54' }}>{t('3')}</b>
                        <h3 className="h3" style={{ marginTop: '10px' }}>
                          {t('Pilot')}
                        </h3>
                        <p style={{ marginTop: '8px', fontSize: '15.5px', color: '#3B4A66' }}>
                          {t('Validate the proposed solution on a manageable scale.')}
                        </p>
                      </div>
                    </div>
                    <div
                      className="grow"
                      style={{
                        flex: '1 1 170px',
                        minHeight: '353px',
                        borderRadius: '18px 18px 0 0',
                        overflow: 'hidden',
                        background: 'linear-gradient(180deg,#D5E4FF,#fff)',
                      }}
                    >
                      <div style={{ height: '5px', background: '#102B54' }} />
                      <div style={{ padding: '20px' }}>
                        <b style={{ font: '800 44px/1.1 Manrope,sans-serif', color: '#102B54' }}>{t('4')}</b>
                        <h3 className="h3" style={{ marginTop: '10px' }}>
                          {t('Deploy')}
                        </h3>
                        <p style={{ marginTop: '8px', fontSize: '15.5px', color: '#3B4A66' }}>
                          {t('Implement and integrate with your existing systems.')}
                        </p>
                      </div>
                    </div>
                    <div
                      className="grow"
                      style={{
                        flex: '1 1 170px',
                        minHeight: '399px',
                        borderRadius: '18px 18px 0 0',
                        overflow: 'hidden',
                        background: 'linear-gradient(180deg,#D5E4FF,#fff)',
                      }}
                    >
                      <div style={{ height: '5px', background: '#102B54' }} />
                      <div style={{ padding: '20px' }}>
                        <b style={{ font: '800 44px/1.1 Manrope,sans-serif', color: '#102B54' }}>{t('5')}</b>
                        <h3 className="h3" style={{ marginTop: '10px' }}>
                          {t('Train')}
                        </h3>
                        <p style={{ marginTop: '8px', fontSize: '15.5px', color: '#3B4A66' }}>
                          {t('Equip employees to use AI confidently and responsibly.')}
                        </p>
                      </div>
                    </div>
                    <div
                      className="grow"
                      style={{
                        flex: '1 1 170px',
                        minHeight: '445px',
                        borderRadius: '18px 18px 0 0',
                        overflow: 'hidden',
                        background: 'linear-gradient(180deg,#BDD3FF,#fff)',
                      }}
                    >
                      <div style={{ height: '5px', background: '#E30613' }} />
                      <div style={{ padding: '20px' }}>
                        <b style={{ font: '800 44px/1.1 Manrope,sans-serif', color: '#102B54' }}>{t('6')}</b>
                        <h3 className="h3" style={{ marginTop: '10px' }}>
                          {t('Optimize')}
                        </h3>
                        <p style={{ marginTop: '8px', fontSize: '15.5px', color: '#3B4A66' }}>
                          {t('Monitor performance, maintain governance and keep improving.')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              <section className="sec pearl">
                <div className="w">
                  <h2 className="h2" style={{ maxWidth: '640px', marginBottom: '40px' }}>
                    {t('Estimate your potential savings')}
                  </h2>
                  <div>
                    <SavingsCalculator />
                  </div>
                </div>
              </section>
              <section className="sec">
                <div
                  className="w"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))',
                    gap: '40px 90px',
                  }}
                >
                  <div style={{ maxWidth: '420px' }}>
                    <h2 className="h2">{t('Your questions, clear answers')}</h2>
                    <p className="lead" style={{ margin: '18px 0 10px' }}>
                      {t('Can’t find yours? Ask the AI assistant, or talk to a person.')}
                    </p>
                    <a className="go" href={link('/faq')}>
                      {t('See all questions')}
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
                  <div style={{ gridColumn: 'span 1', minWidth: '0' }}>
                    <details className="fq" open>
                      <summary>
                        {t('Is AI suitable for small businesses?')}
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14M12 5v14" />
                        </svg>
                      </summary>
                      <p className="lead">
                        {t(
                          'Absolutely. Businesses of every size can benefit from AI. We help identify affordable opportunities that align with your immediate needs, available resources and long-term objectives.',
                        )}
                      </p>
                    </details>
                    <details className="fq">
                      <summary>
                        {t('Can AI work with our existing software?')}
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14M12 5v14" />
                        </svg>
                      </summary>
                      <p className="lead">
                        {t(
                          'Yes, depending on the available integration capabilities. We assess your applications, databases and business systems to see how AI can be added with minimal disruption.',
                        )}
                      </p>
                    </details>
                    <details className="fq">
                      <summary>
                        {t('How does NAIR.AI protect our business data?')}
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14M12 5v14" />
                        </svg>
                      </summary>
                      <p className="lead">
                        {t(
                          'We design solutions with appropriate safeguards, including access controls, data protection measures, monitoring and human oversight, based on how sensitive your information is.',
                        )}
                      </p>
                    </details>
                    <details className="fq">
                      <summary>
                        {t('How long does AI implementation take?')}
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14M12 5v14" />
                        </svg>
                      </summary>
                      <p className="lead">
                        {t(
                          'A focused pilot may take a few weeks, while more complex implementations may require several months. We provide a proposed timeline after the initial assessment.',
                        )}
                      </p>
                    </details>
                  </div>
                </div>
              </section>
              <section className="sec" style={{ paddingTop: '0' }}>
                <div className="w" style={{ position: 'relative', borderRadius: '36px', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', inset: '0' }}>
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
                        'linear-gradient(90deg,rgba(255,255,255,.97),rgba(255,255,255,.88) 48%,rgba(255,255,255,.05))',
                    }}
                  />
                  <div className="two" style={{ position: 'relative', padding: 'clamp(24px,5vw,60px)' }}>
                    <div>
                      <h2 className="h2">{t('Ready to discover what AI can do for your business?')}</h2>
                      <p className="lead" style={{ marginTop: '20px' }}>
                        {t(
                          'Take the first step toward smarter, more efficient operations with a complimentary AI readiness assessment.',
                        )}
                      </p>
                      <p style={{ fontWeight: '600', color: '#102B54', marginTop: '18px' }}>
                        {t('You leave with a clear first step, and it is yours to keep.')}
                      </p>
                    </div>
                    <div>
                      <MeetingPicker />
                    </div>
                  </div>
                </div>
              </section>
            </PageSections>
          </div>
        </main>
        <div>
          <SiteFooter page="Home" />
        </div>
      </div>
    );
  }
}
