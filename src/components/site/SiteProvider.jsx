'use client';

import { createContext, useContext } from 'react';

/**
 * Everything a page needs from the server:
 *   path     address of the page
 *   site     public settings (brand, links, features, answers…)
 *   content  words, pictures and links changed in the admin panel, for this page and for every page
 *   data     records that only this page shows (events, articles, comments…)
 */
export const SiteContext = createContext(null);

export default function SiteProvider({ value, children }) {
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

const SOCIAL_LINKS = {
  'https://www.linkedin.com/in/nairai/': 'linkedin',
  'https://www.instagram.com/naircorp': 'instagram',
  'https://www.youtube.com/@NAIRCORP': 'youtube',
};
const DEFAULT_EMAIL = 'info@nair.ai';
const DEFAULT_ADDRESS = 'New York, United States';

/** Returns the three lookups used by every page: t for words, img for pictures, link for addresses. */
export function contentFor(context, scope = 'page') {
  const changes = context.content[scope] || {};
  const { links } = context.site;

  const t = (value) => {
    if (typeof value !== 'string') return value;
    const words = value.trim();
    if (!words) return value;
    const changed = changes['t:' + words];
    if (changed != null) return value.replace(words, () => changed);
    if (words === DEFAULT_EMAIL && links.email) return links.email;
    if (words === DEFAULT_ADDRESS && scope === 'global' && links.address) return links.address;
    return value;
  };

  const img = (source) => changes['i:' + source] || source;

  const link = (address) => {
    const changed = changes['l:' + address];
    if (changed) return changed;
    if (address === 'mailto:' + DEFAULT_EMAIL && links.email) return 'mailto:' + links.email;
    const network = SOCIAL_LINKS[address];
    return network ? links[network] || '' : address;
  };

  return { t, img, link };
}

export const useSite = () => useContext(SiteContext);
export const useSiteContent = (scope) => contentFor(useContext(SiteContext), scope);
