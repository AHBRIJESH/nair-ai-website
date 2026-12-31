import { config } from '@/server/config';

export const dynamic = 'force-dynamic';

export default function robots() {
  if (!config.allowIndexing) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] },
    sitemap: `${config.siteUrl}/sitemap.xml`,
  };
}
