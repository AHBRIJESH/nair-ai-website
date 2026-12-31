'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import BrandLogo from '@/components/layout/BrandLogo';
import storage from '@/lib/client/storage';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

export default class MeetingConfirmedPage extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { ready: false, b: null, t: [0, 0, 0, 0], r: 0 };
  }
  componentDidMount() {
    this.setState({ ready: true });
    const b = storage.get('booking', null);
    if (b && b.iso) this.setState({ b });
  }
  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      ...(() => {
        const b = state.b,
          d = new Date(b ? b.iso : Date.UTC(2027, 0, 5, 16, 0)),
          Z = 'America/New_York',
          F = (o, z) => new Intl.DateTimeFormat('en-US', { timeZone: z || Z, ...o }).format(d),
          L = state.ready ? Intl.DateTimeFormat().resolvedOptions().timeZone : Z,
          m = b && /45/.test(b.kind) ? 45 : 30,
          e2 = new Date(+d + m * 6e4),
          st = (x) => x.toISOString().replace(/[-:]|\.\d{3}/g, ''),
          ti = encodeURIComponent(
            'NAIR.AI: ' + (m === 45 ? 'personalized demo' : 'free AI readiness assessment'),
          ),
          de = encodeURIComponent(
            'Bring one task your team repeats every week. Please leave private data out.',
          ),
          h = +F({ hour: 'numeric', hourCycle: 'h23' }),
          mi = +F({ minute: 'numeric' }),
          k = Math.min(1, Math.max(0, (h + mi / 60 - 9) / 8)),
          n = state.t.reduce((a, x) => a + x, 0),
          fn = b ? b.name.split(' ')[0] : '';
        return {
          hi: fn ? 'See you soon, ' + fn : 'Your meeting is confirmed',
          wd: F({ weekday: 'long' }),
          dn: F({ day: 'numeric' }),
          mo: F({ month: 'long', year: 'numeric' }),
          ny: F({ hour: 'numeric', minute: '2-digit' }),
          yo:
            L === Z ? '' : F({ weekday: 'short', hour: 'numeric', minute: '2-digit' }, L) + ' where you are.',
          kd: (m === 45 ? 'Personalized demo' : 'Free AI readiness assessment') + ', ' + m + ' minutes',
          who: b ? b.name : 'one curious guest',
          sun:
            'translate(' +
            (14 + 272 * k) +
            ' ' +
            ((1 - k) * (1 - k) * 118 + 2 * k * (1 - k) * -70 + k * k * 118) +
            ')',
          gc:
            'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
            ti +
            '&dates=' +
            st(d) +
            '/' +
            st(e2) +
            '&details=' +
            de,
          oc:
            'https://outlook.live.com/calendar/0/deeplink/compose?subject=' +
            ti +
            '&startdt=' +
            d.toISOString() +
            '&enddt=' +
            e2.toISOString() +
            '&body=' +
            de,
          pn: b ? 'Our team confirms this meeting by email.' : 'Sample ticket. Book a time to see your own.',
          dn4: n + '/4',
          rd: [
            'Tick what you have.',
            'A good start.',
            'Halfway there.',
            'One more.',
            'You are ready. See you there.',
          ][n],
          mn: [5, 15, 10][state.r],
          ...Object.fromEntries(
            [0, 1, 2, 3].flatMap((i) => [
              ['ck' + i, !!state.t[i]],
              ['tk' + i, () => update({ t: state.t.map((x, j) => (j === i ? 1 - x : x)) })],
              ['ry' + i, state.t[i] ? 205 : 128],
              ['rf' + i, state.t[i] ? (n === 4 && i === 1 ? '#E30613' : '#102B54') : '#BFD0EA'],
            ]),
          ),
          ...Object.fromEntries(
            [0, 1, 2].flatMap((i) => [
              ['rg' + i, () => update({ r: i })],
              ['ro' + i, i === state.r],
              ['rc' + i, i === state.r ? '#E30613' : '#BFD0EA'],
              ['rw' + i, i === state.r ? 40 : 24],
            ]),
          ),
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
          <SiteHeader active="Book" />
        </div>
        <main>
          <PageSections>
            <section
              className="top"
              style={{ position: 'relative', paddingBottom: '90px', overflow: 'hidden' }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: '0',
                  background: 'linear-gradient(180deg,#DCEBFF,#fff 80%)',
                }}
              />
              <div className="w" style={{ position: 'relative' }}>
                <h1 className="h1" style={{ maxWidth: '820px' }}>
                  {t(view.hi)}
                </h1>
                <p className="lead" style={{ marginTop: '14px' }}>
                  {t('Keep this ticket. It is all you need.')}
                </p>
                <div className="tick fade">
                  <div
                    style={{
                      padding: 'clamp(24px,3.600vw,50px)',
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,250px),1fr))',
                      gap: '26px 40px',
                      alignItems: 'center',
                    }}
                  >
                    <div>
                      <p style={{ font: '700 20px/1.3 Manrope,sans-serif', color: '#C40511' }}>
                        {t(view.wd)}
                      </p>
                      <p
                        style={{
                          font: '800 clamp(90px,12vw,170px)/.86 Manrope,sans-serif',
                          letterSpacing: '-.06em',
                          color: '#102B54',
                          marginTop: '6px',
                        }}
                      >
                        {t(view.dn)}
                      </p>
                      <p style={{ font: '700 26px/1.3 Manrope,sans-serif', marginTop: '10px' }}>
                        {t(view.mo)}
                      </p>
                    </div>
                    <div>
                      <svg viewBox="0 0 300 130" width="100%" aria-hidden="true">
                        <path
                          d="M14 118Q150 -70 286 118"
                          fill="none"
                          stroke="#C5D5EF"
                          strokeWidth="3"
                          strokeDasharray="2 8"
                          strokeLinecap="round"
                        />
                        <path d="M0 118H300" stroke="#102B54" strokeWidth="2" />
                        <g transform={view.sun}>
                          <circle className="halo" r="24" fill="#E30613" opacity=".22" />
                          <g fill="#E30613">
                            <path d="M-3 -15L3 -15L0 -25Z" transform="rotate(0)" />
                            <path d="M-3 -15L3 -15L0 -25Z" transform="rotate(45)" />
                            <path d="M-3 -15L3 -15L0 -25Z" transform="rotate(90)" />
                            <path d="M-3 -15L3 -15L0 -25Z" transform="rotate(135)" />
                            <path d="M-3 -15L3 -15L0 -25Z" transform="rotate(180)" />
                            <path d="M-3 -15L3 -15L0 -25Z" transform="rotate(225)" />
                            <path d="M-3 -15L3 -15L0 -25Z" transform="rotate(270)" />
                            <path d="M-3 -15L3 -15L0 -25Z" transform="rotate(315)" />
                          </g>
                          <circle r="12" fill="#E30613" />
                        </g>
                      </svg>
                      <p
                        style={{
                          font: '800 40px/1.1 Manrope,sans-serif',
                          marginTop: '14px',
                          letterSpacing: '-.03em',
                        }}
                      >
                        {t(view.ny)}
                      </p>
                      <p style={{ color: '#3B4A66', marginTop: '4px' }}>
                        {t('New York time.') + ' '}
                        {t(view.yo)}
                      </p>
                      <p style={{ marginTop: '14px', fontWeight: '600' }}>{t(view.kd)}</p>
                    </div>
                  </div>
                  <div className="stub">
                    <div>
                      <BrandLogo width="150" />
                      <p style={{ marginTop: '18px', fontWeight: '600' }}>
                        {t('Admit') + ' '}
                        {t(view.who)}
                      </p>
                      <p className="note" style={{ marginTop: '4px' }}>
                        {t('Online meeting. The live site will add your video link here.')}
                      </p>
                    </div>
                    <div style={{ display: 'grid', gap: '10px' }}>
                      <b style={{ font: '700 18px/1.3 Manrope,sans-serif' }}>{t('Add to calendar')}</b>
                      <a className="btn red" href={link(view.gc)} target="_blank" rel="noopener">
                        {t('Google Calendar')}
                      </a>
                      <a className="btn line" href={link(view.oc)} target="_blank" rel="noopener">
                        {t('Outlook')}
                      </a>
                      <a className="go" href={link('/book')}>
                        {t('Change the time')}
                      </a>
                    </div>
                  </div>
                </div>
                <p className="note" style={{ marginTop: '16px' }}>
                  {t(view.pn)}
                </p>
              </div>
            </section>
            <section className="sec pearl">
              <div className="w two" style={{ alignItems: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                  <svg
                    viewBox="0 0 440 240"
                    width="100%"
                    role="img"
                    aria-label="A crown that gains a ray for every item you tick"
                    style={{ maxWidth: '480px', margin: '0 auto' }}
                  >
                    <path
                      d={`M-15 -92L15 -92L0 -${view.ry0}Z`}
                      transform="translate(220 230) rotate(-54)"
                      fill={view.rf0}
                      style={{ transition: 'all .4s' }}
                    />
                    <path
                      d={`M-15 -92L15 -92L0 -${view.ry1}Z`}
                      transform="translate(220 230) rotate(-18)"
                      fill={view.rf1}
                      style={{ transition: 'all .4s' }}
                    />
                    <path
                      d={`M-15 -92L15 -92L0 -${view.ry2}Z`}
                      transform="translate(220 230) rotate(18)"
                      fill={view.rf2}
                      style={{ transition: 'all .4s' }}
                    />
                    <path
                      d={`M-15 -92L15 -92L0 -${view.ry3}Z`}
                      transform="translate(220 230) rotate(54)"
                      fill={view.rf3}
                      style={{ transition: 'all .4s' }}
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
                      {t(view.dn4)}
                    </text>
                  </svg>
                </div>
                <div>
                  <h2 className="h2">{t('Get ready in five minutes')}</h2>
                  <div style={{ marginTop: '20px' }}>
                    <label
                      style={{
                        display: 'flex',
                        gap: '16px',
                        alignItems: 'flex-start',
                        padding: '16px 0',
                        borderBottom: '1px solid #C5D5EF',
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={view.ck0}
                        onChange={view.tk0}
                        style={{ marginTop: '3px' }}
                      />
                      <span>
                        <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                          {t('Pick one task')}
                        </b>
                        <span style={{ display: 'block', color: '#3B4A66' }}>
                          {t('Something your team repeats every week.')}
                        </span>
                      </span>
                    </label>
                    <label
                      style={{
                        display: 'flex',
                        gap: '16px',
                        alignItems: 'flex-start',
                        padding: '16px 0',
                        borderBottom: '1px solid #C5D5EF',
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={view.ck1}
                        onChange={view.tk1}
                        style={{ marginTop: '3px' }}
                      />
                      <span>
                        <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                          {t('Note a rough number')}
                        </b>
                        <span style={{ display: 'block', color: '#3B4A66' }}>
                          {t('Minutes, mistakes or messages missed.')}
                        </span>
                      </span>
                    </label>
                    <label
                      style={{
                        display: 'flex',
                        gap: '16px',
                        alignItems: 'flex-start',
                        padding: '16px 0',
                        borderBottom: '1px solid #C5D5EF',
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={view.ck2}
                        onChange={view.tk2}
                        style={{ marginTop: '3px' }}
                      />
                      <span>
                        <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                          {t('Invite one colleague')}
                        </b>
                        <span style={{ display: 'block', color: '#3B4A66' }}>
                          {t('The person who knows the work best.')}
                        </span>
                      </span>
                    </label>
                    <label
                      style={{
                        display: 'flex',
                        gap: '16px',
                        alignItems: 'flex-start',
                        padding: '16px 0',
                        borderBottom: '1px solid #C5D5EF',
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={view.ck3}
                        onChange={view.tk3}
                        style={{ marginTop: '3px' }}
                      />
                      <span>
                        <b className="h3" style={{ fontFamily: 'Manrope,sans-serif' }}>
                          {t('Leave private data out')}
                        </b>
                        <span style={{ display: 'block', color: '#3B4A66' }}>
                          {t('Sample records are enough.')}
                        </span>
                      </span>
                    </label>
                  </div>
                  <p
                    style={{ marginTop: '18px', font: '600 20px/1.4 Manrope,sans-serif', minHeight: '28px' }}
                    aria-live="polite"
                  >
                    {t(view.rd)}
                  </p>
                </div>
              </div>
            </section>
            <section className="sec">
              <div className="w two" style={{ alignItems: 'center' }}>
                <div>
                  <h2 className="h2">{t('How the 30 minutes go')}</h2>
                  <div style={{ marginTop: '22px' }}>
                    <button
                      type="button"
                      onClick={view.rg0}
                      onMouseEnter={view.rg0}
                      aria-pressed={view.ro0}
                      style={css(
                        `display:block;width:100%;padding:18px 0 18px 20px;border-left:5px solid ${view.rc0};transition:all .3s`,
                      )}
                    >
                      <span className="note">{t('First 5 minutes')}</span>
                      <b style={{ display: 'block', font: '700 22px/1.3 Manrope,sans-serif' }}>
                        {t('You talk, we listen')}
                      </b>
                      <span style={{ color: '#3B4A66' }}>
                        {t('Tell us about your business and the task you chose.')}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={view.rg1}
                      onMouseEnter={view.rg1}
                      aria-pressed={view.ro1}
                      style={css(
                        `display:block;width:100%;padding:18px 0 18px 20px;border-left:5px solid ${view.rc1};transition:all .3s`,
                      )}
                    >
                      <span className="note">{t('Next 15 minutes')}</span>
                      <b style={{ display: 'block', font: '700 22px/1.3 Manrope,sans-serif' }}>
                        {t('We look at the task together')}
                      </b>
                      <span style={{ color: '#3B4A66' }}>
                        {t('What AI could prepare, what people must decide, and the risks.')}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={view.rg2}
                      onMouseEnter={view.rg2}
                      aria-pressed={view.ro2}
                      style={css(
                        `display:block;width:100%;padding:18px 0 18px 20px;border-left:5px solid ${view.rc2};transition:all .3s`,
                      )}
                    >
                      <span className="note">{t('Last 10 minutes')}</span>
                      <b style={{ display: 'block', font: '700 22px/1.3 Manrope,sans-serif' }}>
                        {t('You leave with a first step')}
                      </b>
                      <span style={{ color: '#3B4A66' }}>
                        {t(
                          'A suggested pilot, how to measure it, and a rough cost range if we can give one.',
                        )}
                      </span>
                    </button>
                  </div>
                </div>
                <svg
                  viewBox="0 0 300 300"
                  width="100%"
                  style={{ maxWidth: '460px', margin: '0 auto' }}
                  role="img"
                  aria-label="Thirty minutes in three parts"
                >
                  <path
                    d="M156.3 30.2A120 120 0 0 1 250.6 84.6"
                    fill="none"
                    stroke={view.rc0}
                    strokeWidth={view.rw0}
                    style={{ transition: 'all .4s', cursor: 'pointer' }}
                    onClick={view.rg0}
                  />
                  <path
                    d="M256.9 95.5A120 120 0 0 1 49.4 215.4"
                    fill="none"
                    stroke={view.rc1}
                    strokeWidth={view.rw1}
                    style={{ transition: 'all .4s', cursor: 'pointer' }}
                    onClick={view.rg1}
                  />
                  <path
                    d="M43.1 204.5A120 120 0 0 1 143.7 30.2"
                    fill="none"
                    stroke={view.rc2}
                    strokeWidth={view.rw2}
                    style={{ transition: 'all .4s', cursor: 'pointer' }}
                    onClick={view.rg2}
                  />
                  <text
                    x="150"
                    y="160"
                    textAnchor="middle"
                    fontFamily="Manrope,sans-serif"
                    fontWeight="800"
                    fontSize="64"
                    letterSpacing="-3"
                    fill="#102B54"
                  >
                    {t(view.mn)}
                  </text>
                  <text
                    x="150"
                    y="188"
                    textAnchor="middle"
                    fontFamily="Inter,sans-serif"
                    fontSize="15"
                    fill="#3B4A66"
                  >
                    {t('minutes')}
                  </text>
                </svg>
              </div>
            </section>
            <section className="sec pearl">
              <div className="w">
                <h2 className="h2">{t('While you wait')}</h2>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))',
                    gap: '26px',
                    marginTop: '30px',
                  }}
                >
                  <a href={link('/journal/article-1')} className="zoom" style={{ display: 'block' }}>
                    <span
                      style={{ display: 'block', height: '210px', borderRadius: '22px', overflow: 'hidden' }}
                    >
                      <img className="fit" src={img('/assets/art-guide.webp')} alt="" />
                    </span>
                    <b
                      style={{ display: 'block', font: '700 22px/1.3 Manrope,sans-serif', marginTop: '14px' }}
                    >
                      {t('Is your business ready for AI?')}
                    </b>
                    <span style={{ color: '#3B4A66' }}>{t('A two-minute read.')}</span>
                  </a>
                  <a href={link('/calculator')} className="zoom" style={{ display: 'block' }}>
                    <span
                      style={{ display: 'block', height: '210px', borderRadius: '22px', overflow: 'hidden' }}
                    >
                      <img className="fit" src={img('/assets/ind-finance.webp')} alt="" />
                    </span>
                    <b
                      style={{ display: 'block', font: '700 22px/1.3 Manrope,sans-serif', marginTop: '14px' }}
                    >
                      {t('Try the savings calculator')}
                    </b>
                    <span style={{ color: '#3B4A66' }}>{t('Bring the number to the meeting.')}</span>
                  </a>
                  <a href={link('/ai-in-action')} className="zoom" style={{ display: 'block' }}>
                    <span
                      style={{ display: 'block', height: '210px', borderRadius: '22px', overflow: 'hidden' }}
                    >
                      <img className="fit" src={img('/assets/svc-custom.webp')} alt="" />
                    </span>
                    <b
                      style={{ display: 'block', font: '700 22px/1.3 Manrope,sans-serif', marginTop: '14px' }}
                    >
                      {t('See AI in action')}
                    </b>
                    <span style={{ color: '#3B4A66' }}>{t('Fourteen everyday examples.')}</span>
                  </a>
                </div>
              </div>
            </section>
          </PageSections>
        </main>
        <div>
          <SiteFooter page="Meeting confirmed" />
        </div>
      </div>
    );
  }
}
