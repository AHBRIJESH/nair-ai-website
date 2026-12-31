'use client';

import { Children, Fragment } from 'react';
import { useSite } from './SiteProvider';

/** The sections of a page, with the sections added in the page editor placed between them. */
export default function PageSections({ children }) {
  const { content } = useSite();
  const added = content.page.add || [];
  if (!added.length) return children;

  const sections = Children.toArray(children);
  const last = sections.length - 1;
  return sections.map((section, index) => (
    <Fragment key={section.key || index}>
      {section}
      {added
        .filter((item) => Math.min(Number(item.after) || 0, last) === index)
        .map((item) => (
          <AddedSection key={item.id} {...item} />
        ))}
    </Fragment>
  ));
}

function AddedSection({ h: heading, p: text, bt: buttonText, bl: buttonLink, img: picture }) {
  return (
    <section className="sec">
      <div className="w two" style={{ alignItems: 'center' }}>
        <div>
          <h2 className="h2">{heading}</h2>
          <p className="lead" style={{ marginTop: '16px', whiteSpace: 'pre-line' }}>
            {text}
          </p>
          {buttonText ? (
            <div className="row" style={{ marginTop: '24px' }}>
              <a className="btn red" href={buttonLink || '/contact'}>
                {buttonText}
              </a>
            </div>
          ) : null}
        </div>
        {picture ? <img src={picture} alt="" style={{ width: '100%', borderRadius: '26px' }} /> : null}
      </div>
    </section>
  );
}
