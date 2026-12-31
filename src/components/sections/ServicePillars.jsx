'use client';

import React from 'react';
import { calm } from '@/lib/client/motion';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const PD = [
  {
    n: 'AI Consulting & Strategy',
    s: 'Consulting',
    q: 'Where should we start with AI?',
    o: 'Discover where AI can add value.',
    d: 'Turn your business challenges into a practical AI strategy aligned with your goals, budget and operational priorities.',
    g: [
      'AI readiness assessment',
      'Business process analysis',
      'Prioritized opportunities',
      'Technology recommendations',
      'Preliminary cost-benefit analysis',
      'Implementation roadmap',
    ],
    u: '/services/consulting',
  },
  {
    n: 'Custom AI Solutions',
    s: 'Custom AI',
    q: 'What intelligent applications can you build for our business?',
    o: 'Build intelligent tools for your business.',
    d: 'Transform your business information, processes and ideas into intelligent applications designed around your unique requirements.',
    g: [
      'A tailored AI application',
      'System integrations',
      'Data protection controls',
      'Testing results',
      'Technical documentation',
      'User training and support options',
    ],
    u: '/services/custom-ai',
  },
  {
    n: 'AI Agents & Automation',
    s: 'Agents',
    q: 'Which tasks and workflows can AI handle for us?',
    o: 'Automate repetitive tasks and workflows.',
    d: 'Let intelligent AI agents handle repetitive tasks, coordinate workflows and support your business around the clock while your team focuses on higher-value work.',
    g: [
      'Configured AI agents',
      'Automated workflows',
      'Application integrations',
      'Task routing and notifications',
      'Approval steps',
      'Activity and performance reports',
    ],
    u: '/services/agents',
  },
  {
    n: 'AI Governance & Security',
    s: 'Governance',
    q: 'How can we use AI safely and responsibly?',
    o: 'Protect your data and manage AI responsibly.',
    d: 'Adopt artificial intelligence with clear policies, appropriate safeguards and human accountability to protect your business, information and reputation.',
    g: [
      'AI governance framework',
      'AI usage policies',
      'Risk assessment',
      'Recommended security controls',
      'Human oversight procedures',
      'Employee awareness materials',
    ],
    u: '/services/governance',
  },
  {
    n: 'AI Training & Adoption',
    s: 'Training',
    q: 'How can we prepare our employees to use AI effectively?',
    o: 'Empower your workforce with practical AI skills.',
    d: 'Equip your leadership and employees with the knowledge, practical skills and confidence to use artificial intelligence effectively, securely and responsibly.',
    g: [
      'Customized training program',
      'Executive awareness session',
      'Role-based materials',
      'Company-branded e-learning',
      'Practical exercises',
      'Progress reporting',
    ],
    u: '/services/training',
  },
];

export default class ServicePillars extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { k: 2, w: false, go: false };
  }
  componentDidMount() {
    const b = this.box;
    if (!b) return;
    this.fit = () => {
      const w = b.clientWidth;
      if (w > 900) b.style.setProperty('--s', Math.min(1, w / 1440).toFixed(4));
      else b.style.removeProperty('--s');
    };
    this.fit();
    this.ro = new ResizeObserver(this.fit);
    this.ro.observe(b);
    let x0 = null;
    this.ts = (e) => {
      x0 = e.touches[0].clientX;
      this.y0 = e.touches[0].clientY;
    };
    this.te = (e) => {
      if (x0 === null || innerWidth > 900) return;
      const d = e.changedTouches[0].clientX - x0,
        y = e.changedTouches[0].clientY - this.y0;
      x0 = null;
      if (Math.abs(d) > 45 && Math.abs(d) > Math.abs(y) * 1.5)
        this.pick(Math.max(0, Math.min(4, this.state.k + (d < 0 ? 1 : -1))));
    };
    const z = b.querySelector('.zrayk');
    z.addEventListener('touchstart', this.ts, { passive: true });
    z.addEventListener('touchend', this.te, { passive: true });
    if (!calm() && window.IntersectionObserver && b.getBoundingClientRect().top > innerHeight * 0.8) {
      this.setState({ w: true });
      this.io = new IntersectionObserver(
        (x) => {
          if (x.some((i) => i.isIntersecting)) {
            this.io.disconnect();
            this.setState({ w: false });
            this.tm = setTimeout(() => this.setState({ go: true }), 1300);
          }
        },
        { rootMargin: '0px 0px -30% 0px' },
      );
      this.io.observe(b);
    } else this.setState({ go: true });
  }
  componentWillUnmount() {
    clearTimeout(this.tm);
    if (this.io) this.io.disconnect();
    if (this.ro) this.ro.disconnect();
  }
  pick(k) {
    this.setState({ k, go: true });
  }
  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      box: (el) => {
        this.box = el;
      },
      hw: (state.w ? 'zwt' : '') + (state.go ? ' zgo' : ''),
      rt: '--r:' + (2 - state.k) * 36 + 'deg;--n:' + (state.k - 2) * 36 + 'deg',
      pv: () => this.pick((state.k + 4) % 5),
      nx: () => this.pick((state.k + 1) % 5),
      ...(() => {
        const p = PD[state.k];
        return {
          ka: 'a' + state.k,
          kb: 'b' + state.k,
          kc: 'c' + state.k,
          q: p.q,
          n: p.n,
          o: p.o,
          d: p.d,
          u: p.u,
          rs: p.g.map((t) => ({ t })),
        };
      })(),
      ...Object.fromEntries(
        [0, 1, 2, 3, 4].flatMap((k) => [
          ['g' + k, () => this.pick(k)],
          ['q' + k, state.k === k],
          ['c' + k, state.k === k ? 'on' : ''],
        ]),
      ),
    };
  }

  render() {
    const view = this.values();
    const { t, link } = contentFor(this.context);
    return (
      <section className={`zrays ${view.hw}`} ref={view.box} aria-label="Our five ways to put AI to work">
        <div className="zrayh">
          <div className="w">
            <h2 className="h2">{t('Our five ways to put AI to work')}</h2>
            <p className="lead">
              {t(
                'NAIR.AI is a U.S.-based AI company. These five pillars are the work we do, from the first idea to a trained team. Choose one to see what you receive.',
              )}
            </p>
          </div>
        </div>
        <div className="zrayk">
          <div className="zrayt">
            <svg width="1440" height="872" viewBox="0 0 1440 872" aria-hidden="true">
              <line x1="1395.1" y1="836.6" x2="1481.0" y2="832.1" style={{ animationDelay: '-1.40s' }} />
              <line x1="1392.3" y1="801.3" x2="1444.0" y2="795.9" style={{ animationDelay: '-2.80s' }} />
              <line x1="1387.7" y1="766.3" x2="1472.6" y2="752.8" style={{ animationDelay: '-4.20s' }} />
              <line x1="1381.2" y1="731.5" x2="1432.1" y2="720.6" style={{ animationDelay: '-1.00s' }} />
              <line x1="1373.0" y1="697.0" x2="1456.0" y2="674.8" style={{ animationDelay: '-2.40s' }} />
              <line x1="1362.9" y1="663.1" x2="1412.4" y2="647.0" style={{ animationDelay: '-3.80s' }} />
              <line x1="1351.1" y1="629.7" x2="1431.4" y2="598.9" style={{ animationDelay: '-0.60s' }} />
              <line x1="1337.6" y1="597.0" x2="1385.1" y2="575.9" style={{ animationDelay: '-2.00s' }} />
              <line x1="1322.3" y1="565.1" x2="1398.9" y2="526.1" style={{ animationDelay: '-3.40s' }} />
              <line x1="1305.4" y1="534.0" x2="1350.5" y2="508.0" style={{ animationDelay: '-0.20s' }} />
              <line x1="1286.9" y1="503.8" x2="1359.1" y2="457.0" style={{ animationDelay: '-1.60s' }} />
              <line x1="1266.9" y1="474.7" x2="1309.0" y2="444.1" style={{ animationDelay: '-3.00s' }} />
              <line x1="1245.4" y1="446.6" x2="1312.2" y2="392.5" style={{ animationDelay: '-4.40s' }} />
              <line x1="1222.4" y1="419.7" x2="1261.0" y2="384.9" style={{ animationDelay: '-1.20s' }} />
              <line x1="1198.0" y1="394.0" x2="1258.8" y2="333.2" style={{ animationDelay: '-2.60s' }} />
              <line x1="1172.3" y1="369.6" x2="1207.1" y2="331.0" style={{ animationDelay: '-4.00s' }} />
              <line x1="1145.4" y1="346.6" x2="1199.5" y2="279.8" style={{ animationDelay: '-0.80s' }} />
              <line x1="1117.3" y1="325.1" x2="1147.9" y2="283.0" style={{ animationDelay: '-2.20s' }} />
              <line x1="1088.2" y1="305.1" x2="1135.0" y2="232.9" style={{ animationDelay: '-3.60s' }} />
              <line x1="1058.0" y1="286.6" x2="1084.0" y2="241.5" style={{ animationDelay: '-0.40s' }} />
              <line x1="1026.9" y1="269.7" x2="1065.9" y2="193.1" style={{ animationDelay: '-1.80s' }} />
              <line x1="995.0" y1="254.4" x2="1016.1" y2="206.9" style={{ animationDelay: '-3.20s' }} />
              <line x1="962.3" y1="240.9" x2="993.1" y2="160.6" style={{ animationDelay: '-0.00s' }} />
              <line x1="928.9" y1="229.1" x2="945.0" y2="179.6" style={{ animationDelay: '-1.40s' }} />
              <line x1="895.0" y1="219.0" x2="917.2" y2="136.0" style={{ animationDelay: '-2.80s' }} />
              <line x1="860.5" y1="210.8" x2="871.4" y2="159.9" style={{ animationDelay: '-4.20s' }} />
              <line x1="825.7" y1="204.3" x2="839.2" y2="119.4" style={{ animationDelay: '-1.00s' }} />
              <line x1="790.7" y1="199.7" x2="796.1" y2="148.0" style={{ animationDelay: '-2.40s' }} />
              <line x1="755.4" y1="196.9" x2="759.9" y2="111.0" style={{ animationDelay: '-3.80s' }} />
              <line x1="720.0" y1="196.0" x2="720.0" y2="144.0" style={{ animationDelay: '-0.60s' }} />
              <line x1="684.6" y1="196.9" x2="680.1" y2="111.0" style={{ animationDelay: '-2.00s' }} />
              <line x1="649.3" y1="199.7" x2="643.9" y2="148.0" style={{ animationDelay: '-3.40s' }} />
              <line x1="614.3" y1="204.3" x2="600.8" y2="119.4" style={{ animationDelay: '-0.20s' }} />
              <line x1="579.5" y1="210.8" x2="568.6" y2="159.9" style={{ animationDelay: '-1.60s' }} />
              <line x1="545.0" y1="219.0" x2="522.8" y2="136.0" style={{ animationDelay: '-3.00s' }} />
              <line x1="511.1" y1="229.1" x2="495.0" y2="179.6" style={{ animationDelay: '-4.40s' }} />
              <line x1="477.7" y1="240.9" x2="446.9" y2="160.6" style={{ animationDelay: '-1.20s' }} />
              <line x1="445.0" y1="254.4" x2="423.9" y2="206.9" style={{ animationDelay: '-2.60s' }} />
              <line x1="413.1" y1="269.7" x2="374.1" y2="193.1" style={{ animationDelay: '-4.00s' }} />
              <line x1="382.0" y1="286.6" x2="356.0" y2="241.5" style={{ animationDelay: '-0.80s' }} />
              <line x1="351.8" y1="305.1" x2="305.0" y2="232.9" style={{ animationDelay: '-2.20s' }} />
              <line x1="322.7" y1="325.1" x2="292.1" y2="283.0" style={{ animationDelay: '-3.60s' }} />
              <line x1="294.6" y1="346.6" x2="240.5" y2="279.8" style={{ animationDelay: '-0.40s' }} />
              <line x1="267.7" y1="369.6" x2="232.9" y2="331.0" style={{ animationDelay: '-1.80s' }} />
              <line x1="242.0" y1="394.0" x2="181.2" y2="333.2" style={{ animationDelay: '-3.20s' }} />
              <line x1="217.6" y1="419.7" x2="179.0" y2="384.9" style={{ animationDelay: '-0.00s' }} />
              <line x1="194.6" y1="446.6" x2="127.8" y2="392.5" style={{ animationDelay: '-1.40s' }} />
              <line x1="173.1" y1="474.7" x2="131.0" y2="444.1" style={{ animationDelay: '-2.80s' }} />
              <line x1="153.1" y1="503.8" x2="80.9" y2="457.0" style={{ animationDelay: '-4.20s' }} />
              <line x1="134.6" y1="534.0" x2="89.5" y2="508.0" style={{ animationDelay: '-1.00s' }} />
              <line x1="117.7" y1="565.1" x2="41.1" y2="526.1" style={{ animationDelay: '-2.40s' }} />
              <line x1="102.4" y1="597.0" x2="54.9" y2="575.9" style={{ animationDelay: '-3.80s' }} />
              <line x1="88.9" y1="629.7" x2="8.6" y2="598.9" style={{ animationDelay: '-0.60s' }} />
              <line x1="77.1" y1="663.1" x2="27.6" y2="647.0" style={{ animationDelay: '-2.00s' }} />
              <line x1="67.0" y1="697.0" x2="-16.0" y2="674.8" style={{ animationDelay: '-3.40s' }} />
              <line x1="58.8" y1="731.5" x2="7.9" y2="720.6" style={{ animationDelay: '-0.20s' }} />
              <line x1="52.3" y1="766.3" x2="-32.6" y2="752.8" style={{ animationDelay: '-1.60s' }} />
              <line x1="47.7" y1="801.3" x2="-4.0" y2="795.9" style={{ animationDelay: '-3.00s' }} />
              <line x1="44.9" y1="836.6" x2="-41.0" y2="832.1" style={{ animationDelay: '-4.40s' }} />
            </svg>
            <div className="zrayw" style={css(view.rt)}>
              <button
                type="button"
                className={`zrayb ${view.c0}`}
                onClick={view.g0}
                aria-pressed={view.q0}
                aria-label={'AI Consulting & Strategy'}
                style={{
                  left: '110.1px',
                  top: '519.9px',
                  width: '387.8px',
                  height: '348.5px',
                  '--dx': '-43.7px',
                  '--dy': '-14.2px',
                  '--dl': '0.00s',
                  transformOrigin: '610px 352px',
                  clipPath:
                    "path('M0.0 344.1A610 610 0 0 1 111.8 0.0L387.8 195.1A272 272 0 0 0 338.0 348.5Z')",
                }}
              >
                <span
                  className="zrayi"
                  style={{ backgroundImage: 'url(/assets/svc-strategy.webp)', backgroundPosition: '46% 50%' }}
                />
                <span
                  className="zrayv"
                  style={{
                    background:
                      'radial-gradient(circle at 610px 352px,rgba(6,20,46,.88) 272px,rgba(6,20,46,.5) 402px,rgba(6,20,46,.05) 520px)',
                  }}
                />
              </button>
              <span
                className={`zrayl ${view.c0}`}
                style={{ left: '383px', top: '763px', '--dx': '-43.7px', '--dy': '-14.2px', '--dl': '0.00s' }}
                aria-hidden="true"
              >
                <span>{t('Consulting')}</span>
              </span>
              <button
                type="button"
                className={`zrayb ${view.c1}`}
                onClick={view.g1}
                aria-pressed={view.q1}
                aria-label="Custom AI Solutions"
                style={{
                  left: '231.2px',
                  top: '294.4px',
                  width: '401.3px',
                  height: '414.9px',
                  '--dx': '-27.0px',
                  '--dy': '-37.2px',
                  '--dl': '0.08s',
                  transformOrigin: '489px 578px',
                  clipPath:
                    "path('M0.0 212.6A610 610 0 0 1 292.7 0.0L401.3 320.1A272 272 0 0 0 270.8 414.9Z')",
                }}
              >
                <span
                  className="zrayi"
                  style={{ backgroundImage: 'url(/assets/svc-custom.webp)', backgroundPosition: '60% 50%' }}
                />
                <span
                  className="zrayv"
                  style={{
                    background:
                      'radial-gradient(circle at 489px 578px,rgba(6,20,46,.88) 272px,rgba(6,20,46,.5) 402px,rgba(6,20,46,.05) 520px)',
                  }}
                />
              </button>
              <span
                className={`zrayl ${view.c1}`}
                style={{ left: '512px', top: '586px', '--dx': '-27.0px', '--dy': '-37.2px', '--dl': '0.08s' }}
                aria-hidden="true"
              >
                <span>{t('Custom AI')}</span>
              </span>
              <button
                type="button"
                className={`zrayb ${view.c2}`}
                onClick={view.g2}
                aria-pressed={view.q2}
                aria-label={'AI Agents & Automation'}
                style={{
                  left: '539.1px',
                  top: '262.0px',
                  width: '361.8px',
                  height: '350.2px',
                  '--dx': '0.0px',
                  '--dy': '-46.0px',
                  '--dl': '0.16s',
                  transformOrigin: '181px 610px',
                  clipPath:
                    "path('M0.0 27.4A610 610 0 0 1 361.8 27.4L261.5 350.2A272 272 0 0 0 100.2 350.2Z')",
                }}
              >
                <span
                  className="zrayi"
                  style={{ backgroundImage: 'url(/assets/svc-agents.webp)', backgroundPosition: '78% 40%' }}
                />
                <span
                  className="zrayv"
                  style={{
                    background:
                      'radial-gradient(circle at 181px 610px,rgba(6,20,46,.88) 272px,rgba(6,20,46,.5) 402px,rgba(6,20,46,.05) 520px)',
                  }}
                />
              </button>
              <span
                className={`zrayl ${view.c2}`}
                style={{ left: '720px', top: '518px', '--dx': '0.0px', '--dy': '-46.0px', '--dl': '0.16s' }}
                aria-hidden="true"
              >
                <span>{t('Agents')}</span>
              </span>
              <button
                type="button"
                className={`zrayb ${view.c3}`}
                onClick={view.g3}
                aria-pressed={view.q3}
                aria-label={'AI Governance & Security'}
                style={{
                  left: '807.4px',
                  top: '294.4px',
                  width: '401.3px',
                  height: '414.9px',
                  '--dx': '27.0px',
                  '--dy': '-37.2px',
                  '--dl': '0.24s',
                  transformOrigin: '-87px 578px',
                  clipPath:
                    "path('M108.6 0.0A610 610 0 0 1 401.3 212.6L130.5 414.9A272 272 0 0 0 0.0 320.1Z')",
                }}
              >
                <span
                  className="zrayi"
                  style={{
                    backgroundImage: 'url(/assets/svc-governance.webp)',
                    backgroundPosition: '46% 50%',
                  }}
                />
                <span
                  className="zrayv"
                  style={{
                    background:
                      'radial-gradient(circle at -87px 578px,rgba(6,20,46,.88) 272px,rgba(6,20,46,.5) 402px,rgba(6,20,46,.05) 520px)',
                  }}
                />
              </button>
              <span
                className={`zrayl ${view.c3}`}
                style={{ left: '928px', top: '586px', '--dx': '27.0px', '--dy': '-37.2px', '--dl': '0.24s' }}
                aria-hidden="true"
              >
                <span>{t('Governance')}</span>
              </span>
              <button
                type="button"
                className={`zrayb ${view.c4}`}
                onClick={view.g4}
                aria-pressed={view.q4}
                aria-label={'AI Training & Adoption'}
                style={{
                  left: '942.1px',
                  top: '519.9px',
                  width: '387.8px',
                  height: '348.5px',
                  '--dx': '43.7px',
                  '--dy': '-14.2px',
                  '--dl': '0.32s',
                  transformOrigin: '-222px 352px',
                  clipPath:
                    "path('M276.0 0.0A610 610 0 0 1 387.8 344.1L49.9 348.5A272 272 0 0 0 0.0 195.1Z')",
                }}
              >
                <span
                  className="zrayi"
                  style={{ backgroundImage: 'url(/assets/svc-training.webp)', backgroundPosition: '52% 50%' }}
                />
                <span
                  className="zrayv"
                  style={{
                    background:
                      'radial-gradient(circle at -222px 352px,rgba(6,20,46,.88) 272px,rgba(6,20,46,.5) 402px,rgba(6,20,46,.05) 520px)',
                  }}
                />
              </button>
              <span
                className={`zrayl ${view.c4}`}
                style={{ left: '1057px', top: '763px', '--dx': '43.7px', '--dy': '-14.2px', '--dl': '0.32s' }}
                aria-hidden="true"
              >
                <span>{t('Training')}</span>
              </span>
            </div>
          </div>
          <div className="zrayc">
            <div className="zri">
              <button type="button" className="zraya" onClick={view.pv} aria-label="Previous pillar">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.400"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M14.500 5.500L8 12l6.500 6.500" />
                </svg>
              </button>
              <div className="zrin" key={view.ka}>
                <h3>{t(view.n)}</h3>
                <p>{t(view.o)}</p>
              </div>
              <a className="btn red" href={link(view.u)}>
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
              <button type="button" className="zraya" onClick={view.nx} aria-label="Next pillar">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.400"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9.500 5.500L16 12l-6.500 6.500" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div className="w">
          <div className="zrayx" aria-live="polite">
            <div className="fade" key={view.kb}>
              <p className="q">{t(view.q)}</p>
              <div className="zraym">
                <h3>{t(view.n)}</h3>
                <p>{t(view.d)}</p>
                <a className="btn red" href={link(view.u)}>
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
              </div>
            </div>
            <ul className="fade" key={view.kc} aria-label="What you receive">
              {(view.rs || []).map((r, i) => (
                <li key={i}>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1D4FD0"
                    strokeWidth="2.600"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: 'none', marginTop: '3px' }}
                  >
                    <path d="M4 12.500l5.500 5.500L20 7" />
                  </svg>
                  <span>{t(r.t)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    );
  }
}
