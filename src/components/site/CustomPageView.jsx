'use client';

import SiteFooter from '@/components/layout/SiteFooter';
import SiteHeader from '@/components/layout/SiteHeader';

/** A page made in the admin panel: a title, one sentence and any number of sections. */
export default function CustomPageView({ page }) {
  return (
    <div className="pg">
      <div>
        <SiteHeader active="" />
      </div>
      <main>
        <section className="top" style={{ paddingBottom: '90px' }}>
          <div className="w">
            <h1 className="h1" style={{ maxWidth: '900px' }}>
              {page.t}
            </h1>
            <p className="lead" style={{ maxWidth: '640px', marginTop: '18px' }}>
              {page.sum}
            </p>
          </div>
          {page.blocks.map((block, index) => (
            <PageBlock key={index} block={block} isTinted={index % 2 === 1} />
          ))}
        </section>
      </main>
      <div>
        <SiteFooter page="Article" />
      </div>
    </div>
  );
}

function PageBlock({ block, isTinted }) {
  return (
    <section className={isTinted ? 'sec pearl' : 'sec'}>
      <div className={block.img ? 'w two' : 'w'} style={{ alignItems: 'center' }}>
        <div>
          <h2 className="h2">{block.h}</h2>
          <p className="lead" style={{ marginTop: '16px', whiteSpace: 'pre-line', maxWidth: '720px' }}>
            {block.p}
          </p>
          {block.bt ? (
            <div className="row" style={{ marginTop: '24px' }}>
              <a className="btn red" href={block.bl || '/contact'}>
                {block.bt}
              </a>
            </div>
          ) : null}
        </div>
        {block.img ? <img src={block.img} alt="" style={{ width: '100%', borderRadius: '26px' }} /> : null}
      </div>
    </section>
  );
}
