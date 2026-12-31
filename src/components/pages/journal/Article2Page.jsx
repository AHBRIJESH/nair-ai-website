'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import storage from '@/lib/client/storage';
import { submit } from '@/lib/client/api';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const URL_ = 'https://www.nair.ai/journal/agents';
const ARTICLE = 'article-2';

export default class Article2Page extends React.Component {
  static contextType = SiteContext;
  constructor(props, context) {
    super(props, context);
    this.state = {
      lk: false,
      sh: '',
      so: false,
      ms: '',
      cm: context.data.comments || [],
      n: '',
      t: '',
      er: '',
      rd: 0,
    };
  }
  componentDidMount() {
    this.setState({ lk: storage.get('liked', []).includes(ARTICLE) });
    this.f = () => {
      const d = document.scrollingElement,
        h = d.scrollHeight - innerHeight;
      this.setState({ rd: h > 0 ? Math.round((d.scrollTop / h) * 100) : 0 });
    };
    addEventListener('scroll', this.f, { passive: true });
  }
  componentWillUnmount() {
    removeEventListener('scroll', this.f);
    clearTimeout(this.ti);
  }
  async cp() {
    let ok = true;
    try {
      await navigator.clipboard.writeText(URL_);
    } catch (e) {
      ok = false;
    }
    this.setState({ so: false, sh: ok ? 'Link copied' : URL_ });
    this.ti = setTimeout(() => this.setState({ sh: '' }), 4000);
  }
  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      rd: state.rd + '%',
      lk: state.lk,
      hf: state.lk ? '#E30613' : 'none',
      like: () => {
        const on = !state.lk,
          L = storage.get('liked', []).filter((x) => x !== ARTICLE);
        storage.set('liked', on ? [...L, ARTICLE] : L);
        submit('/api/articles/' + ARTICLE + '/like', { on }).catch(() => {});
        update({ lk: on });
      },
      ms: state.ms || 'Comments appear after our team has read them.',
      so: state.so,
      share: () => update({ so: !state.so }),
      copy: () => this.cp(),
      sh: state.sh,
      cm: state.cm,
      none: !state.cm.length,
      n: state.n,
      sn: (e) => update({ n: e.target.value }),
      t: state.t,
      st: (e) => update({ t: e.target.value }),
      er: state.er,
      add: (ev) => {
        ev.preventDefault();
        if (!state.n.trim() || !state.t.trim()) return update({ er: 'Please add your name and a comment.' });
        submit('/api/articles/' + ARTICLE + '/comments', { name: state.n.trim(), text: state.t.trim() })
          .then(() =>
            update({ t: '', er: '', ms: 'Thank you. Your comment appears after our team has read it.' }),
          )
          .catch((e) => update({ er: e.message }));
      },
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
            <div
              aria-hidden="true"
              style={css(
                `position:fixed;left:0;top:0;height:5px;width:${view.rd};background:#E30613;z-index:80`,
              )}
            />
            <article>
              <header className="top">
                <div className="w" style={{ maxWidth: '980px' }}>
                  <a className="go" href={link('/journal')}>
                    {t('Journal')}
                  </a>
                  <h1 className="h1" style={{ marginTop: '8px' }}>
                    {t('What AI agents can do for you after closing time')}
                  </h1>
                  <p className="lead" style={{ marginTop: '18px' }}>
                    {t('A look at one missed call, and what happens to it overnight.')}
                  </p>
                  <p className="note" style={{ marginTop: '16px' }}>
                    {t('AI Agents. By the NAIR.AI Team. 2 min read. Draft for approval.')}
                  </p>
                </div>
                <div
                  className="w zoom"
                  style={{ height: 'clamp(260px,38vw,540px)', borderRadius: '30px', marginTop: '36px' }}
                >
                  <div className="par" style={{ height: '100%' }}>
                    <img
                      className="fit"
                      src={img('/assets/art-night.webp')}
                      alt="Stock photograph for the article"
                    />
                  </div>
                </div>
              </header>
              <div
                className="w"
                style={{ maxWidth: '720px', fontSize: '20px', lineHeight: '1.75', padding: '40px 0 20px' }}
              >
                <aside
                  style={{
                    background: '#EFF5FF',
                    borderRadius: '22px',
                    padding: '24px 28px',
                    fontSize: '18px',
                    lineHeight: '1.5',
                  }}
                >
                  <b style={{ font: '700 20px/1.3 Manrope,sans-serif' }}>{t('In short')}</b>
                  <ul style={{ display: 'grid', gap: '8px', marginTop: '12px' }}>
                    <li style={{ display: 'flex', gap: '10px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('The message becomes a task at once.')}
                    </li>
                    <li style={{ display: 'flex', gap: '10px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('A reply is drafted, never sent alone.')}
                    </li>
                    <li style={{ display: 'flex', gap: '10px' }}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#1D4FD0"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none', marginTop: '3px' }}
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {t('Staff begin the day with a clear list.')}
                    </li>
                  </ul>
                </aside>
                <p style={{ marginTop: '20px' }}>
                  {t(
                    'It is 9:40 in the evening. A customer calls, nobody answers, and they leave a message. In many businesses that message is found the next morning, somewhere between coffee and the first meeting.',
                  )}
                </p>
                <h2
                  style={{
                    fontWeight: '800',
                    fontSize: '30px',
                    lineHeight: '1.25',
                    letterSpacing: '-.02em',
                    marginTop: '44px',
                  }}
                >
                  {t('The same call, with an agent')}
                </h2>
                <p style={{ marginTop: '20px' }}>
                  {t(
                    'An AI agent turns the message into a task. It notes who called, what they need and how urgent it sounds. It drafts a reply using approved information and suggests two times for a call back.',
                  )}
                </p>
                <blockquote
                  className="rv"
                  style={{
                    margin: '40px 0',
                    font: '800 clamp(28px,3vw,42px)/1.2 Manrope,sans-serif',
                    letterSpacing: '-.03em',
                    color: '#102B54',
                  }}
                >
                  {t('Nothing is sent until a person has read it.')}
                </blockquote>
                <h2
                  style={{
                    fontWeight: '800',
                    fontSize: '30px',
                    lineHeight: '1.25',
                    letterSpacing: '-.02em',
                    marginTop: '44px',
                  }}
                >
                  {t('Where people stay involved')}
                </h2>
                <p style={{ marginTop: '20px' }}>
                  {t(
                    'Pricing, complaints and anything unusual go straight to staff. The agent’s job is to prepare, remind and record. Your team’s job is to decide.',
                  )}
                </p>
                <h2
                  style={{
                    fontWeight: '800',
                    fontSize: '30px',
                    lineHeight: '1.25',
                    letterSpacing: '-.02em',
                    marginTop: '44px',
                  }}
                >
                  {t('How to try it')}
                </h2>
                <p style={{ marginTop: '20px' }}>
                  {t(
                    'Begin with one channel, such as voicemail or a contact form. Run it beside your current process for two weeks and compare what was missed before and after.',
                  )}
                </p>
                <h2
                  style={{
                    fontWeight: '800',
                    fontSize: '30px',
                    lineHeight: '1.25',
                    letterSpacing: '-.02em',
                    marginTop: '44px',
                  }}
                >
                  {t('What to write down first')}
                </h2>
                <p style={{ marginTop: '20px' }}>
                  {t(
                    'List the questions you hear most, the approved answers, and the topics an agent must always pass to a person. Two pages are usually enough to begin.',
                  )}
                </p>
                <h2
                  style={{
                    fontWeight: '800',
                    fontSize: '30px',
                    lineHeight: '1.25',
                    letterSpacing: '-.02em',
                    marginTop: '44px',
                  }}
                >
                  {t('What to measure')}
                </h2>
                <p style={{ marginTop: '20px' }}>
                  {t(
                    'Count missed enquiries, the time to a first reply and how many drafts were sent without changes. If the third number is low, improve the approved answers before you add more channels.',
                  )}
                </p>
              </div>
            </article>
            <section className="w" style={{ maxWidth: '720px', padding: '20px 0 90px' }}>
              <div
                style={{
                  display: 'flex',
                  gap: '10px',
                  alignItems: 'center',
                  padding: '18px 0',
                  borderBlock: '1px solid #C5D5EF',
                }}
              >
                <button
                  type="button"
                  className="ico"
                  onClick={view.like}
                  aria-pressed={view.lk}
                  aria-label="Like"
                  title="Like"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill={view.hf}
                    stroke="#E30613"
                    strokeWidth="2"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20z" />
                  </svg>
                </button>
                <span style={{ position: 'relative' }}>
                  <button
                    type="button"
                    className="ico"
                    onClick={view.share}
                    aria-expanded={view.so}
                    aria-label="Share"
                    title="Share"
                  >
                    <svg
                      width="23"
                      height="23"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 15V3M7.5 7L12 2.8 16.5 7M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
                    </svg>
                  </button>
                  {view.so ? (
                    <div className="menu fade" role="group" aria-label="Share this article on">
                      <a
                        href={link(
                          'https://wa.me/?text=What%20AI%20agents%20can%20do%20for%20you%20after%20closing%20time%20https%3A%2F%2Fwww.nair.ai%2Fjournal%2Fagents',
                        )}
                        target="_blank"
                        rel="noopener"
                      >
                        {t('WhatsApp')}
                      </a>
                      <a
                        href={link(
                          'https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.nair.ai%2Fjournal%2Fagents',
                        )}
                        target="_blank"
                        rel="noopener"
                      >
                        {t('LinkedIn')}
                      </a>
                      <a
                        href={link(
                          'https://twitter.com/intent/tweet?text=What%20AI%20agents%20can%20do%20for%20you%20after%20closing%20time&url=https%3A%2F%2Fwww.nair.ai%2Fjournal%2Fagents',
                        )}
                        target="_blank"
                        rel="noopener"
                      >
                        {t('X')}
                      </a>
                      <a
                        href={link(
                          'https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fwww.nair.ai%2Fjournal%2Fagents',
                        )}
                        target="_blank"
                        rel="noopener"
                      >
                        {t('Facebook')}
                      </a>
                      <a
                        href={link(
                          'mailto:?subject=What%20AI%20agents%20can%20do%20for%20you%20after%20closing%20time&body=https%3A%2F%2Fwww.nair.ai%2Fjournal%2Fagents',
                        )}
                        target="_blank"
                        rel="noopener"
                      >
                        {t('Email')}
                      </a>
                    </div>
                  ) : null}
                </span>
                <button
                  type="button"
                  className="ico"
                  onClick={view.copy}
                  aria-label="Copy link"
                  title="Copy link"
                >
                  <svg
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M10 14a4.5 4.5 0 0 0 6.6.4l3-3A4.5 4.5 0 0 0 13.2 5L12 6.2M14 10a4.5 4.5 0 0 0-6.6-.4l-3 3A4.5 4.5 0 0 0 10.800 19L12 17.800" />
                  </svg>
                </button>
                <span className="note" aria-live="polite" style={{ overflowWrap: 'anywhere' }}>
                  {t(view.sh)}
                </span>
              </div>
              <h2 className="h3" style={{ fontSize: '28px', marginTop: '44px' }}>
                {t('Comments')}
              </h2>
              {view.none ? (
                <p style={{ color: '#3B4A66', marginTop: '8px' }}>
                  {t('No comments yet. Start the conversation.')}
                </p>
              ) : null}
              {(view.cm || []).map((c, i) => (
                <div
                  key={i}
                  className="fade"
                  style={{
                    background: '#EFF5FF',
                    borderRadius: '18px',
                    padding: '18px 20px',
                    marginTop: '14px',
                  }}
                >
                  <b>{t(c.n)}</b>
                  <p style={{ marginTop: '4px' }}>{t(c.t)}</p>
                </div>
              ))}
              <form
                onSubmit={view.add}
                noValidate
                style={{ display: 'grid', gap: '14px', marginTop: '22px' }}
              >
                <label className="f">
                  {t('Your name')}
                  <input name="name" autoComplete="name" value={view.n} onChange={view.sn} />
                </label>
                <label className="f">
                  {t('Comment')}
                  <textarea name="comment" value={view.t} onChange={view.st} />
                </label>
                {view.er ? (
                  <p className="err" role="alert">
                    {t(view.er)}
                  </p>
                ) : null}
                <div>
                  <button type="submit" className="btn red">
                    {t('Post comment')}
                  </button>
                </div>
                <p className="note">{t(view.ms)}</p>
              </form>
            </section>
            <section className="sec pearl">
              <div className="w">
                <h2 className="h2">{t('Read next')}</h2>
                <div className="two" style={{ marginTop: '28px' }}>
                  <a href={link('/journal/article-3')} className="zoom" style={{ display: 'block' }}>
                    <span
                      style={{ display: 'block', height: '260px', borderRadius: '24px', overflow: 'hidden' }}
                    >
                      <img className="fit" src={img('/assets/ai-layers.webp')} alt="" />
                    </span>
                    <b
                      style={{ display: 'block', font: '700 24px/1.3 Manrope,sans-serif', marginTop: '16px' }}
                    >
                      {t('AI governance: protecting your business in plain language')}
                    </b>
                  </a>
                  <a href={link('/journal/article-4')} className="zoom" style={{ display: 'block' }}>
                    <span
                      style={{ display: 'block', height: '260px', borderRadius: '24px', overflow: 'hidden' }}
                    >
                      <img className="fit" src={img('/assets/ai-branch.webp')} alt="" />
                    </span>
                    <b
                      style={{ display: 'block', font: '700 24px/1.3 Manrope,sans-serif', marginTop: '16px' }}
                    >
                      {t('How to choose a first AI project')}
                    </b>
                  </a>
                </div>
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
                  <h2 className="h2">{t('Would this work in your business?')}</h2>
                  <p className="lead" style={{ margin: '18px 0 28px' }}>
                    {t(
                      'Take the first step toward smarter, more efficient operations with a complimentary AI readiness assessment.',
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
          <SiteFooter page="What AI agents can do for you after closing time" />
        </div>
      </div>
    );
  }
}
