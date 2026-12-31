'use client';

import React from 'react';
import { calm } from '@/lib/client/motion';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const E = [
  [
    7,
    '7:00 AM',
    'Before anyone arrives',
    'Overnight emails are sorted. Three are urgent, eleven can wait, and drafts are ready.',
    'Maria sends two and rewrites one.',
    '/services/agents',
  ],
  [
    9.67,
    '9:40 AM',
    'The invoices land',
    'Forty invoices are read and matched. One is $50 too high.',
    'Omar calls the supplier.',
    '/industries/finance',
  ],
  [
    13,
    '1:00 PM',
    'A question at lunch',
    '“Can I carry over vacation?” is answered from the handbook, with the page shown.',
    'HR gets lunch in peace.',
    '/services/custom-ai',
  ],
  [
    16.75,
    '4:45 PM',
    'A new hire practices',
    'A ten-minute lesson uses a real task from her own job.',
    'Her manager sees what she learned.',
    '/services/training',
  ],
  [
    21.67,
    '9:40 PM',
    'A customer calls late',
    'The call becomes a task, a draft reply and a proposed time.',
    'Nothing is sent until morning.',
    '/services/agents',
  ],
];
const SK = [
  [5, '#F9C6A0', '#FFE9D6'],
  [7, '#BBD6FF', '#FFE6CF'],
  [10, '#A9CBFF', '#F1F7FF'],
  [14, '#9CC4FF', '#F4F9FF'],
  [17, '#8FB4F0', '#FFD9B0'],
  [19, '#4A5FA5', '#FF9E6B'],
  [20.5, '#14275A', '#5A4A86'],
  [22, '#081733', '#1B3568'],
  [25, '#081733', '#1B3568'],
];
const hx = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)),
  mix = (a, b, k) =>
    'rgb(' +
    hx(a)
      .map((v, i) => Math.round(v + (hx(b)[i] - v) * k))
      .join(',') +
    ')';

export default class DayWithAi extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { f: 9.67 };
  }
  componentDidMount() {
    if (calm()) return;
    this.io = new IntersectionObserver(
      (e) => {
        this.vis = e[0].isIntersecting;
      },
      { threshold: 0.4 },
    );
    if (this.el) this.io.observe(this.el);
    this.i = 1;
    this.iv = setInterval(() => {
      if (this.held || !this.vis) return;
      this.i = (this.i + 1) % E.length;
      this.to(E[this.i][0]);
    }, 3800);
  }
  componentWillUnmount() {
    clearInterval(this.iv);
    cancelAnimationFrame(this.r);
    if (this.io) this.io.disconnect();
  }
  to(v) {
    cancelAnimationFrame(this.r);
    if (calm()) return this.setState({ f: v });
    const a = this.state.f,
      t0 = performance.now(),
      st = (n) => {
        let k = Math.min(1, (n - t0) / 1300);
        k = k * k * (3 - 2 * k);
        this.setState({ f: a + (v - a) * k });
        if (k < 1) this.r = requestAnimationFrame(st);
      };
    this.r = requestAnimationFrame(st);
  }
  pos(e) {
    const r = this.el.getBoundingClientRect(),
      k = Math.min(1, Math.max(0, (((e.clientX - r.left) / r.width) * 1440 - 70) / 1300));
    this.setState({ f: 6 + k * 16.5 });
  }
  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      ...(() => {
        const f = state.f;
        let i = 0;
        while (i < SK.length - 2 && f >= SK[i + 1][0]) i++;
        const k = Math.min(1, Math.max(0, (f - SK[i][0]) / (SK[i + 1][0] - SK[i][0]))),
          nt = Math.min(1, Math.max(0, (f - 18.2) / 2)),
          p = (f - 6) / 16.5,
          x = 70 + 1300 * p,
          y = (1 - p) * (1 - p) * 330 + 2 * p * (1 - p) * -190 + p * p * 330;
        let n = 0;
        E.forEach((q, j) => {
          if (Math.abs(q[0] - f) < Math.abs(E[n][0] - f)) n = j;
        });
        const q = E[n];
        return {
          sky:
            'linear-gradient(180deg,' +
            mix(SK[i][1], SK[i + 1][1], k) +
            ',' +
            mix(SK[i][2], SK[i + 1][2], k) +
            ' 82%)',
          night: nt,
          dayo: 1 - nt,
          sx: x / 14.4 + '%',
          sy: y / 4.7 + '%',
          sc: mix('#E30613', '#F4F8FF', nt),
          fl: (() => {
            const w = Math.max(0, 1 - Math.abs(f - 6.4) / 2.2, 1 - Math.abs(f - 18.6) / 2.4);
            return (
              'sepia(' +
              (w * 0.42).toFixed(2) +
              ') saturate(' +
              (1 + w * 0.55).toFixed(2) +
              ') brightness(' +
              (1.04 - w * 0.16).toFixed(2) +
              ')'
            );
          })(),
          t: q[1],
          h: q[2],
          a: q[3],
          b: q[4],
          u: q[5],
          es: E.map((w, j) => ({
            t: w[1],
            on: j === n,
            cls: 'pill' + (j === n ? ' on' : ''),
            go: () => {
              this.held = true;
              this.to(w[0]);
            },
          })),
        };
      })(),
      box: (el) => {
        this.el = el;
      },
      dn: (e) => {
        if (e.target.closest('a,button,.card')) return;
        this.held = true;
        this.on = true;
        cancelAnimationFrame(this.r);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch (_) {}
        this.pos(e);
      },
      mv: (e) => {
        if (this.on) this.pos(e);
      },
      up: () => {
        this.on = false;
      },
    };
  }

  render() {
    const view = this.values();
    const { t, link } = contentFor(this.context);
    return (
      <div className="pg" style={{ minHeight: '0' }}>
        <div className="w two" style={{ alignItems: 'end', padding: '60px 0 34px' }}>
          <h2 className="h2">{t('One day, with AI beside you')}</h2>
          <p className="lead" style={{ maxWidth: '460px' }}>
            {t(
              'Drag the sun across the city. See what AI prepares at each hour, and what your people decide.',
            )}
          </p>
        </div>
        <div
          className="day"
          ref={view.box}
          onPointerDown={view.dn}
          onPointerMove={view.mv}
          onPointerUp={view.up}
          onPointerCancel={view.up}
          style={css(
            `position:relative;height:clamp(300px,33vw,500px);overflow:hidden;background:${view.sky}`,
          )}
        >
          <svg
            viewBox="0 0 1440 470"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
          >
            <g fill="#fff" style={css(`opacity:${view.night}`)}>
              <circle cx="279" cy="47" r="1" />
              <circle cx="927" cy="289" r="1.4" />
              <circle cx="91" cy="76" r="1.4" />
              <circle cx="720" cy="53" r="2" />
              <circle cx="969" cy="49" r="1.4" />
              <circle cx="61" cy="265" r="2" />
              <circle cx="29" cy="205" r="1.4" />
              <circle cx="1193" cy="16" r="2" />
              <circle cx="147" cy="51" r="1" />
              <circle cx="1309" cy="69" r="1.4" />
              <circle cx="852" cy="179" r="1.4" />
              <circle cx="1421" cy="244" r="1.4" />
              <circle cx="947" cy="287" r="1" />
              <circle cx="1062" cy="273" r="1" />
              <circle cx="635" cy="54" r="1.4" />
              <circle cx="45" cy="127" r="2" />
              <circle cx="231" cy="264" r="2" />
              <circle cx="1351" cy="258" r="1.4" />
              <circle cx="23" cy="198" r="1.4" />
              <circle cx="293" cy="113" r="2" />
              <circle cx="347" cy="185" r="2" />
              <circle cx="905" cy="265" r="1" />
              <circle cx="669" cy="217" r="2" />
              <circle cx="513" cy="111" r="2" />
              <circle cx="882" cy="112" r="1" />
              <circle cx="787" cy="122" r="2" />
              <circle cx="648" cy="117" r="1" />
              <circle cx="275" cy="264" r="1.4" />
              <circle cx="83" cy="42" r="1.4" />
              <circle cx="346" cy="67" r="1.4" />
              <circle cx="965" cy="150" r="1" />
              <circle cx="847" cy="205" r="2" />
              <circle cx="1064" cy="262" r="2" />
              <circle cx="645" cy="241" r="1.4" />
              <circle cx="152" cy="26" r="1.4" />
              <circle cx="1244" cy="31" r="2" />
              <circle cx="575" cy="191" r="1.4" />
              <circle cx="1329" cy="298" r="1" />
              <circle cx="1312" cy="79" r="1.4" />
              <circle cx="931" cy="107" r="1" />
              <circle cx="545" cy="131" r="1" />
              <circle cx="96" cy="69" r="1.4" />
              <circle cx="223" cy="284" r="2" />
              <circle cx="1310" cy="198" r="1" />
              <circle cx="1401" cy="111" r="1" />
              <circle cx="973" cy="141" r="1" />
              <circle cx="22" cy="251" r="2" />
              <circle cx="74" cy="101" r="1" />
              <circle cx="557" cy="187" r="2" />
              <circle cx="1428" cy="276" r="2" />
              <circle cx="1258" cy="91" r="1.4" />
              <circle cx="1433" cy="124" r="1" />
              <circle cx="840" cy="208" r="1" />
              <circle cx="922" cy="242" r="1" />
              <circle cx="1281" cy="13" r="1.4" />
              <circle cx="1126" cy="267" r="1.4" />
              <circle cx="949" cy="177" r="2" />
              <circle cx="419" cy="60" r="2" />
              <circle cx="1314" cy="73" r="1" />
              <circle cx="496" cy="209" r="1" />
              <circle cx="634" cy="284" r="1.4" />
              <circle cx="536" cy="18" r="1.4" />
              <circle cx="1033" cy="52" r="1" />
              <circle cx="902" cy="185" r="2" />
              <circle cx="863" cy="150" r="1.4" />
              <circle cx="58" cy="121" r="1" />
              <circle cx="878" cy="27" r="1" />
              <circle cx="1091" cy="181" r="2" />
              <circle cx="287" cy="250" r="1" />
              <circle cx="1057" cy="275" r="2" />
              <circle cx="1411" cy="235" r="1.4" />
              <circle cx="1185" cy="54" r="1" />
              <circle cx="899" cy="279" r="2" />
              <circle cx="594" cy="297" r="2" />
              <circle cx="336" cy="277" r="2" />
              <circle cx="1146" cy="141" r="1.4" />
              <circle cx="1374" cy="205" r="2" />
              <circle cx="426" cy="165" r="1" />
              <circle cx="1115" cy="278" r="1.4" />
              <circle cx="1173" cy="264" r="1" />
              <circle cx="841" cy="284" r="1" />
              <circle cx="1030" cy="12" r="2" />
              <circle cx="772" cy="24" r="2" />
              <circle cx="90" cy="274" r="1.4" />
              <circle cx="1114" cy="298" r="1" />
              <circle cx="1005" cy="57" r="2" />
              <circle cx="341" cy="43" r="2" />
              <circle cx="939" cy="221" r="1.4" />
              <circle cx="551" cy="136" r="1.4" />
              <circle cx="1009" cy="75" r="1.4" />
            </g>
            <path
              d="M70 330Q720 -190 1370 330"
              fill="none"
              stroke="#fff"
              strokeWidth="2.500"
              strokeDasharray="2 10"
              strokeLinecap="round"
              opacity=".8"
            />
          </svg>{' '}
          <span aria-hidden="true" style={css(`position:absolute;left:${view.sx};top:${view.sy}`)}>
            <svg
              width="130"
              height="130"
              viewBox="-65 -65 130 130"
              style={{ display: 'block', margin: '-65px' }}
            >
              <circle className="halo" r="50" fill={view.sc} opacity=".25" />
              <g fill={view.sc} style={css(`opacity:${view.dayo}`)}>
                <path d="M-6 -33L6 -33L0 -52Z" transform="rotate(0)" />
                <path d="M-6 -33L6 -33L0 -52Z" transform="rotate(45)" />
                <path d="M-6 -33L6 -33L0 -52Z" transform="rotate(90)" />
                <path d="M-6 -33L6 -33L0 -52Z" transform="rotate(135)" />
                <path d="M-6 -33L6 -33L0 -52Z" transform="rotate(180)" />
                <path d="M-6 -33L6 -33L0 -52Z" transform="rotate(225)" />
                <path d="M-6 -33L6 -33L0 -52Z" transform="rotate(270)" />
                <path d="M-6 -33L6 -33L0 -52Z" transform="rotate(315)" />
              </g>
              <circle r="26" fill={view.sc} />
            </svg>
          </span>
          <div
            className="cty1"
            role="img"
            aria-label="New York City skyline"
            style={css(`background-image:url(/assets/city-day.webp);filter:${view.fl}`)}
          />
          <div
            className="cty1"
            aria-hidden="true"
            style={css(`background-image:url(/assets/city-night.webp);opacity:${view.night}`)}
          />
        </div>
        <div className="w" style={{ padding: '22px 0 60px' }}>
          <div className="row" role="group" aria-label="Choose a time of day" style={{ gap: '10px' }}>
            {(view.es || []).map((q, i) => (
              <button key={i} type="button" className={q.cls} onClick={q.go} aria-pressed={q.on}>
                {t(q.t)}
              </button>
            ))}
          </div>
          <div
            aria-live="polite"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))',
              gap: '16px 44px',
              marginTop: '26px',
              minHeight: '150px',
            }}
          >
            <p
              style={{
                font: '800 clamp(52px,5.600vw,82px)/1 Manrope,sans-serif',
                letterSpacing: '-.05em',
                color: '#C40511',
                whiteSpace: 'nowrap',
              }}
            >
              {t(view.t)}
            </p>
            <div>
              <h3 className="h3">{t(view.h)}</h3>
              <p style={{ marginTop: '6px', color: '#3B4A66' }}>{t(view.a)}</p>
            </div>
            <div>
              <h3 className="h3">{t('Your people decide')}</h3>
              <p style={{ marginTop: '6px', color: '#3B4A66' }}>{t(view.b)}</p>
              <a className="go" href={link(view.u)}>
                {t('See how')}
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
    );
  }
}
