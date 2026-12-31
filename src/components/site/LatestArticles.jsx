'use client';

import { longDate } from '@/lib/dates';
import { useSite } from './SiteProvider';

/** Articles written in the admin panel, shown above the main Journal list. */
export default function LatestArticles() {
  const articles = useSite().data.articles || [];
  if (!articles.length) return null;
  return (
    <div style={{ padding: '34px 0', borderBottom: '1px solid #C5D5EF' }}>
      <h2 className="h2">New this month</h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,340px),1fr))',
          gap: '34px',
          marginTop: '26px',
        }}
      >
        {articles.map((article) => (
          <a
            key={article.id}
            href={`/journal/post/${article.id}`}
            className="zoom"
            style={{ display: 'block' }}
          >
            <span style={{ display: 'block', height: '250px', borderRadius: '22px', overflow: 'hidden' }}>
              <img className="fit" src={article.img} alt="" />
            </span>
            <span className="note" style={{ display: 'block', marginTop: '16px' }}>
              {article.cat}, {longDate(article.at)}
            </span>
            <b style={{ display: 'block', font: '700 23px/1.3 Manrope,sans-serif', marginTop: '4px' }}>
              {article.t}
            </b>
            <span style={{ display: 'block', color: '#3B4A66', marginTop: '6px', fontSize: '16px' }}>
              {article.sum}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
