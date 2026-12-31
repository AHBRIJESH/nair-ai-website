import search from '@/content/search.json';
import { config } from '../config';
import { get } from '../db/records';

const SHARE_IMAGE = {
  url: '/assets/share.jpg',
  width: 1200,
  height: 630,
  alt: 'NAIR.AI, AI for All, above the New York skyline',
};

const robotsFor = (isPrivate) =>
  config.allowIndexing && !isPrivate
    ? { index: true, follow: true, 'max-image-preview': 'large' }
    : { index: false, follow: !isPrivate };

export function buildMetadata({
  path,
  title,
  description,
  shareTitle,
  isPrivate = false,
  type = 'website',
  image,
}) {
  const images = [image ? { url: image } : SHARE_IMAGE];
  return {
    metadataBase: new URL(config.siteUrl),
    title,
    description,
    alternates: { canonical: path },
    robots: robotsFor(isPrivate),
    openGraph: {
      siteName: 'NAIR.AI',
      locale: 'en_US',
      type,
      url: path,
      title: shareTitle || title,
      description,
      images,
    },
    twitter: { card: 'summary_large_image', title: shareTitle || title, description, images },
  };
}

/** Title and description of a page. Words saved in the admin panel are used first. */
export function pageMetadata(path) {
  const original = search[path];
  const saved = get('seo', path) || {};
  return buildMetadata({
    path,
    title: saved.t || original.title,
    description: saved.d || original.description,
    shareTitle: saved.t || original.shareTitle,
    isPrivate: original.private || saved.no,
    type: path.startsWith('/journal/') ? 'article' : 'website',
  });
}

/** Facts about the page for search engines, with the address of this website. */
export function structuredData(path) {
  const graph = search[path]?.structuredData;
  if (!graph) return null;
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
    .replaceAll('https://nair.ai', config.siteUrl)
    .replace(/</g, '\\u003c');
}

/** Every address that search engines may show. */
export const publicPaths = () =>
  Object.keys(search).filter((path) => !search[path].private && !(get('seo', path) || {}).no);
