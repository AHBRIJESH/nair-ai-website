'use client';

import { useSite } from './SiteProvider';

export function FooterPhone() {
  const { phone } = useSite().site.links;
  return phone ? <p style={{ marginTop: '4px', fontWeight: 500, fontSize: '16px' }}>{phone}</p> : null;
}

/** Links that exist only when they are set in the admin panel. */
export function FooterExtraLinks() {
  const { links, feat, footerPages } = useSite().site;
  const items = footerPages.map((page) => ({ text: page.t, href: `/page/${page.id}` }));
  if (links.facebook) items.push({ text: 'Facebook', href: links.facebook });
  if (links.x) items.push({ text: 'X', href: links.x });
  if (feat.bro && feat.brof)
    items.push({ text: 'Download our brochure', href: feat.brof, download: feat.bron });
  return items.map((item) => (
    <a
      key={item.href}
      href={item.href}
      download={item.download}
      style={{ display: 'block', padding: '6px 0', color: '#3B4A66', fontSize: '16px' }}
    >
      {item.text}
    </a>
  ));
}
