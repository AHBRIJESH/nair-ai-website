'use client';

import React from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import PageSections from '@/components/site/PageSections';
import SiteFooter from '@/components/layout/SiteFooter';
import storage from '@/lib/client/storage';
import { submit } from '@/lib/client/api';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const URL_ = 'https://www.nair.ai/journal/meeting-notes';
const ARTICLE = 'article-6';

export default class Article6Page extends React.Component {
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
                    {t('Turn meeting notes into action items')}
                  </h1>
                  <p className="lead" style={{ marginTop: '18px' }}>
                    {t('A twenty-minute exercise for your team, with fictional notes.')}
                  </p>
                  <p className="note" style={{ marginTop: '16px' }}>
                    {t('Training. By the NAIR.AI Team. 2 min read. Draft for approval.')}
                  </p>
                </div>
                <div
                  className="w zoom"
                  style={{ height: 'clamp(260px,38vw,540px)', borderRadius: '30px', marginTop: '36px' }}
                >
                  <div className="par" style={{ height: '100%' }}>
                    <img
                      className="fit"
                      src={img('/assets/art-workshop.webp')}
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
                      {t('Use fictional notes.')}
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
                      {t('Ask for task, owner and deadline.')}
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
                      {t('Check what AI guessed.')}
                    </li>
                  </ul>
                </aside>
                <p style={{ marginTop: '20px' }}>
                  {t(
                    'This is a good first workshop because everyone has meetings and nobody loves the follow-up.',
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
                  {t('Set it up')}
                </h2>
                <p style={{ marginTop: '20px' }}>
                  {t(
                    'Write half a page of fictional notes. Include three clear tasks, one vague promise and one date that contradicts another. Do not use notes from a real meeting.',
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
                  {t('Ask for the list')}
                </h2>
                <p style={{ marginTop: '20px' }}>
                  {t(
                    'Ask your approved AI tool for a table with the task, the owner and the deadline. Ask it to list anything unclear separately.',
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
                  {t('The vague promise is the interesting part.')}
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
                  {t('Check it together')}
                </h2>
                <p style={{ marginTop: '20px' }}>
                  {t(
                    'Compare every owner and date with the notes. Did it notice the contradiction? Did it invent an owner for the vague promise? Talk about what you would check next time.',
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
                  {t('A request you can copy')}
                </h2>
                <p style={{ marginTop: '20px' }}>
                  {t(
                    '“Read these notes. Make a table with the task, the owner and the deadline. If an owner or date is missing, write ‘not stated’. List contradictions below the table.”',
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
                  {t('Take it into real work')}
                </h2>
                <p style={{ marginTop: '20px' }}>
                  {t(
                    'Agree who sends the list, who checks it and where it is stored. Then try it for two weeks with one regular meeting. Ask the group one question at the end: did fewer things slip?',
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
                          'https://wa.me/?text=Turn%20meeting%20notes%20into%20action%20items%20https%3A%2F%2Fwww.nair.ai%2Fjournal%2Fmeeting-notes',
                        )}
                        target="_blank"
                        rel="noopener"
                      >
                        {t('WhatsApp')}
                      </a>
                      <a
                        href={link(
                          'https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.nair.ai%2Fjournal%2Fmeeting-notes',
                        )}
                        target="_blank"
                        rel="noopener"
                      >
                        {t('LinkedIn')}
                      </a>
                      <a
                        href={link(
                          'https://twitter.com/intent/tweet?text=Turn%20meeting%20notes%20into%20action%20items&url=https%3A%2F%2Fwww.nair.ai%2Fjournal%2Fmeeting-notes',
                        )}
                        target="_blank"
                        rel="noopener"
                      >
                        {t('X')}
                      </a>
                      <a
                        href={link(
                          'https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fwww.nair.ai%2Fjournal%2Fmeeting-notes',
                        )}
                        target="_blank"
                        rel="noopener"
                      >
                        {t('Facebook')}
                      </a>
                      <a
                        href={link(
                          'mailto:?subject=Turn%20meeting%20notes%20into%20action%20items&body=https%3A%2F%2Fwww.nair.ai%2Fjournal%2Fmeeting-notes',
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
                  <a href={link('/journal/article-1')} className="zoom" style={{ display: 'block' }}>
                    <span
                      style={{ display: 'block', height: '260px', borderRadius: '24px', overflow: 'hidden' }}
                    >
                      <img className="fit" src={img('/assets/art-guide.webp')} alt="" />
                    </span>
                    <b
                      style={{ display: 'block', font: '700 24px/1.3 Manrope,sans-serif', marginTop: '16px' }}
                    >
                      {t('Is your business ready for AI? A practical way to find out')}
                    </b>
                  </a>
                  <a href={link('/journal/article-2')} className="zoom" style={{ display: 'block' }}>
                    <span
                      style={{ display: 'block', height: '260px', borderRadius: '24px', overflow: 'hidden' }}
                    >
                      <img className="fit" src={img('/assets/art-night.webp')} alt="" />
                    </span>
                    <b
                      style={{ display: 'block', font: '700 24px/1.3 Manrope,sans-serif', marginTop: '16px' }}
                    >
                      {t('What AI agents can do for you after closing time')}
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
          <SiteFooter page="Turn meeting notes into action items" />
        </div>
      </div>
    );
  }
}
