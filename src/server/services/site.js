import { cache } from 'react';
import { asMap, currentRevision, get, list, setting } from '../db/records';
import { config } from '../config';

const KEY = Symbol.for('nair.public-site');

export const isPublished = (article, now = Date.now()) =>
  article.on && (article.st === 'published' || article.st === 'scheduled') && article.at <= now;

const pictureOf = (id) => get('media', id)?.src || id || '';

/** Settings that every page of the website needs. They are read again only when something was changed. */
export function publicSite() {
  const revision = currentRevision();
  const minute = Math.floor(Date.now() / 60000);
  const saved = globalThis[KEY];
  if (saved && saved.revision === revision && saved.minute === minute) return saved.site;

  const settings = asMap('settings');
  const { nair, hand, bar, bart, barl, wa, wan, bro, brof, bron, delay } = settings.feat;
  const site = {
    brand: settings.brand,
    links: settings.links,
    feat: { nair, hand, bar, bart, barl, wa, wan, bro, brof, bron, delay },
    calc: settings.calc,
    newsletter: settings.news.on,
    rec: settings.priv.rec,
    ask: settings.priv.popup,
    qa: list('qa')
      .filter((item) => item.on)
      .map((item) => [item.q, item.a]),
    off: list('posts')
      .filter((article) => article.fixed && !isPublished(article))
      .map((article) => article.fixed),
    show: list('hidden')
      .filter((page) => page.on)
      .map((page) => page.p),
    footerPages: list('xpages')
      .filter((page) => page.on && page.foot)
      .map(({ id, t }) => ({ id, t })),
    chatUrl: config.chatbotUrl,
  };
  globalThis[KEY] = { revision, minute, site };
  return site;
}

export const publicArticles = () =>
  list('posts')
    .filter((article) => !article.fixed && isPublished(article))
    .sort((a, b) => b.at - a.at)
    .map((article) => ({ ...article, img: pictureOf(article.img) }));

export const findArticle = cache((id) => {
  const article = get('posts', id);
  if (!article || article.fixed || !isPublished(article)) return null;
  return { ...article, img: pictureOf(article.img) };
});

export const findCustomPage = cache((id) => {
  const page = get('xpages', id);
  return page && page.on ? page : null;
});

export const publicEvents = () =>
  list('events')
    .filter((event) => event.on && event.at > Date.now())
    .sort((a, b) => a.at - b.at)
    .map(({ id, t, at, min, place, sum, img, seats, reg }) => ({
      id,
      t,
      at,
      min,
      place,
      sum,
      img: pictureOf(img),
      left: seats - reg.length,
    }));

export const approvedComments = (post) =>
  list('comments')
    .filter((comment) => comment.post === post && comment.ok)
    .reverse()
    .map(({ n, t }) => ({ n, t }));

const DATA_FOR_PAGE = {
  '/journal': () => ({
    articles: publicArticles()
      .slice(0, 9)
      .map(({ body, ...article }) => article),
  }),
  '/events': () => ({ events: publicEvents() }),
  '/about': () => ({
    people: list('people').filter((person) => person.on),
    logos: list('logos').filter((logo) => logo.on),
  }),
};

export function pageData(path) {
  if (DATA_FOR_PAGE[path]) return DATA_FOR_PAGE[path]();
  const article = /^\/journal\/(article-\d)$/.exec(path);
  return article ? { comments: approvedComments(article[1]) } : {};
}

export const pageContent = (path) => ({ page: get('live', path) || {}, global: get('live', '*') || {} });

/** A page can be hidden from visitors: an article that is switched off, or a page that is not published yet. */
export function isHiddenPage(path) {
  const site = publicSite();
  const article = /^\/journal\/article-(\d)$/.exec(path);
  if (article) return site.off.includes(Number(article[1]));
  return ['/pricing', '/stories'].includes(path) && !site.show.includes(path);
}

export { setting };
