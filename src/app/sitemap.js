import { config } from '@/server/config';
import { list } from '@/server/db/records';
import { isHiddenPage, publicArticles } from '@/server/services/site';
import { publicPaths } from '@/server/site/metadata';

export const dynamic = 'force-dynamic';

export default function sitemap() {
  const pages = publicPaths()
    .filter((path) => !isHiddenPage(path))
    .map((path) => ({ url: config.siteUrl + path }));
  const articles = publicArticles().map((article) => ({
    url: `${config.siteUrl}/journal/post/${article.id}`,
    lastModified: new Date(article.at),
  }));
  const customPages = list('xpages')
    .filter((page) => page.on)
    .map((page) => ({ url: `${config.siteUrl}/page/${page.id}` }));
  return [...pages, ...articles, ...customPages];
}
