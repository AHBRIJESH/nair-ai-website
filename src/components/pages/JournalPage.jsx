'use client';

import React from 'react';
import LatestArticles from '@/components/site/LatestArticles';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const P = [
  [
    'Is your business ready for AI? A practical way to find out',
    'AI Strategy',
    'Four things to settle before you spend anything.',
    '2 min read',
    '/assets/art-guide.webp',
    '/journal/article-1',
  ],
  [
    'What AI agents can do for you after closing time',
    'AI Agents',
    'A look at one missed call, and what happens to it overnight.',
    '2 min read',
    '/assets/art-night.webp',
    '/journal/article-2',
  ],
  [
    'AI governance: protecting your business in plain language',
    'AI Governance',
    'You do not need a hundred-page policy. You need four clear answers.',
    '2 min read',
    '/assets/ai-layers.webp',
    '/journal/article-3',
  ],
  [
    'How to choose a first AI project',
    'AI Strategy',
    'Look for repeated work with a clear finish line.',
    '2 min read',
    '/assets/ai-branch.webp',
    '/journal/article-4',
  ],
  [
    'Using AI at work: a practical checklist',
    'Training',
    'Three habits that prevent most problems.',
    '2 min read',
    '/assets/art-check.webp',
    '/journal/article-5',
  ],
  [
    'Turn meeting notes into action items',
    'Training',
    'A twenty-minute exercise for your team, with fictional notes.',
    '2 min read',
    '/assets/art-workshop.webp',
    '/journal/article-6',
  ],
];

export default class JournalPage extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { c: 'All', q: '' };
  }

  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      ...(() => {
        const C = ['All', ...new Set(P.map((p) => p[1]))],
          L = P.filter(
            (p) =>
              (state.c === 'All' || p[1] === state.c) &&
              (p[0] + p[2]).toLowerCase().includes(state.q.trim().toLowerCase()),
          );
        return {
          cs: C.map((n) => ({ n, cls: 'pill' + (n === state.c ? ' on' : ''), go: () => update({ c: n }) })),
          q: state.q,
          sq: (e) => update({ q: e.target.value }),
          ps: L.map((p) => ({ t: p[0], c: p[1], s: p[2], m: p[3], img: p[4], u: p[5] })),
          none: !L.length,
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
          <SiteHeader active="Resources" />
        </div>
        <main>
          <PageSections>
            <section className="top">
              <div className="w">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    flexWrap: 'wrap',
                    gap: '20px',
                    borderBottom: '4px solid #06142E',
                    paddingBottom: '18px',
                  }}
                >
                  <h1
                    style={{
                      fontWeight: '800',
                      fontSize: 'clamp(70px,14.5vw,210px)',
                      lineHeight: '.82',
                      letterSpacing: '-.06em',
                    }}
                  >
                    {t('Journal')}
                  </h1>
                  <p className="lead" style={{ maxWidth: '300px' }}>
                    {t('Explore AI. Discover opportunities. Stay informed.')}
                  </p>
                </div>
                <LatestArticles />
                <a
                  href={link('/journal/article-1')}
                  className="two zoom"
                  style={{ padding: '34px 0', borderBottom: '1px solid #C5D5EF' }}
                >
                  <span
                    style={{ display: 'block', height: '440px', borderRadius: '26px', overflow: 'hidden' }}
                  >
                    <img
                      className="fit"
                      src={img('/assets/art-guide.webp')}
                      alt="Colleagues reviewing charts around a table"
                    />
                  </span>
                  <span>
                    <span className="note">{t('AI Strategy, 2 min read')}</span>
                    <b
                      style={{
                        display: 'block',
                        font: '800 clamp(30px,3.6vw,52px)/1.1 Manrope,sans-serif',
                        letterSpacing: '-.03em',
                        marginTop: '10px',
                      }}
                    >
                      {t('Is your business ready for AI? A practical way to find out')}
                    </b>
                    <span className="lead" style={{ display: 'block', marginTop: '14px' }}>
                      {t('Four things to settle before you spend anything.')}
                    </span>
                    <span className="go" style={{ marginTop: '14px' }}>
                      {t('Read the article')}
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
                    </span>
                  </span>
                </a>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '16px',
                    alignItems: 'end',
                    padding: '30px 0',
                  }}
                >
                  <div className="row">
                    {(view.cs || []).map((c, i) => (
                      <button key={i} type="button" className={c.cls} onClick={c.go}>
                        {t(c.n)}
                      </button>
                    ))}
                  </div>
                  <label className="f" style={{ width: 'min(300px,100%)' }}>
                    {t('Search articles')}
                    <input type="search" name="q" value={view.q} onChange={view.sq} />
                  </label>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,340px),1fr))',
                    gap: '44px 34px',
                  }}
                >
                  {(view.ps || []).map((p, i) => (
                    <a key={i} href={link(p.u)} className="zoom" style={{ display: 'block' }}>
                      <span
                        style={{
                          display: 'block',
                          height: '250px',
                          borderRadius: '22px',
                          overflow: 'hidden',
                        }}
                      >
                        <img className="fit" src={img(p.img)} alt="" />
                      </span>
                      <span className="note" style={{ display: 'block', marginTop: '16px' }}>
                        {t(p.c)}
                        {', '}
                        {t(p.m)}
                      </span>
                      <b
                        style={{
                          display: 'block',
                          font: '700 23px/1.3 Manrope,sans-serif',
                          marginTop: '4px',
                        }}
                      >
                        {t(p.t)}
                      </b>
                      <span
                        style={{ display: 'block', color: '#3B4A66', marginTop: '6px', fontSize: '16px' }}
                      >
                        {t(p.s)}
                      </span>
                    </a>
                  ))}
                </div>
                {view.none ? (
                  <p className="lead">{t('No article matches that yet. Try another word or category.')}</p>
                ) : null}
              </div>
            </section>
            <div style={{ height: '100px' }} />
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
                  <h2 className="h2">{t('Have a question we should write about?')}</h2>
                  <p className="lead" style={{ margin: '18px 0 28px' }}>
                    {t('Tell us what you would like explained in plain language.')}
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
                      {t('Suggest a topic')}
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </PageSections>
        </main>
        <div>
          <SiteFooter page="Journal" />
        </div>
      </div>
    );
  }
}
