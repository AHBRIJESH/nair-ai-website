'use client';

import SiteFooter from '@/components/layout/SiteFooter';
import SiteHeader from '@/components/layout/SiteHeader';
import { ArticleText } from '@/lib/article-text';
import { longDate } from '@/lib/dates';

const readingMinutes = (text) => Math.max(1, Math.round(text.split(/\s+/).length / 200));

/** An article written in the admin panel. */
export default function ArticleView({ article }) {
  return (
    <div className="pg">
      <div>
        <SiteHeader active="Resources" />
      </div>
      <main>
        <section className="top" style={{ paddingBottom: '90px' }}>
          <article className="w" style={{ maxWidth: '860px' }}>
            <a className="go" href="/journal">
              All articles
            </a>
            <h1 className="h1" style={{ fontSize: 'clamp(38px,5vw,68px)', marginTop: '14px' }}>
              {article.t}
            </h1>
            <p className="lead" style={{ marginTop: '18px' }}>
              {article.sum}
            </p>
            <p className="note" style={{ marginTop: '16px' }}>
              {article.cat}, {longDate(article.at)}, {readingMinutes(article.body)} min read
            </p>
            <img
              src={article.img}
              alt=""
              style={{
                width: '100%',
                height: 'clamp(240px,40vw,440px)',
                objectFit: 'cover',
                borderRadius: '28px',
                margin: '34px 0 20px',
              }}
            />
            <div style={{ fontSize: '19px', lineHeight: '1.7' }}>
              <ArticleText text={article.body} />
            </div>
            <div className="row" style={{ marginTop: '44px' }}>
              <a className="btn red" href="/book">
                Book a Free AI Assessment
              </a>
            </div>
          </article>
        </section>
      </main>
      <div>
        <SiteFooter page="Article" />
      </div>
    </div>
  );
}
