/* Helpers for reading records. */
import pages from '@/content/pages.json';
import { DAY, currentTime } from './format';
import { app } from './state';

export const PAGES = pages.map((p) => [p.path, p.name]);
export const pageName = (p) =>
  (PAGES.find((x) => x[0] === p) || [
    0,
    ((app.db && app.db.xpages.find((x) => '/page/' + x.id === p)) || {}).t || p,
  ])[1];
let visitCache = null;

export const forgetSessions = () => {
  visitCache = null;
};

/** Visits of people who agreed to be measured, newest first. */
export function sessions() {
  if (!visitCache)
    visitCache = app.db.visits
      .map((v) => ({
        ...v,
        pages: v.pages.map((p) => ({
          ...p,
          acts: p.acts || [],
        })),
      }))
      .sort((a, b) => b.at - a.at);
  const now = currentTime();
  for (const s of visitCache) s.live = now - (s.last || 0) < 2e4;
  return visitCache;
}

export const totalSeconds = (s) => s.pages.reduce((a, p) => a + p.s, 0);

export const visitsInRange = (d, off = 0) => {
  const e = currentTime() - off * d * DAY,
    b = e - d * DAY;
  return sessions().filter((s) => s.at > b && s.at <= e);
};

export const countBy = (L, f) => {
  const o = {};
  for (const x of L) {
    const k = f(x);
    o[k] = (o[k] || 0) + 1;
  }
  return Object.entries(o)
    .map(([n, v]) => ({
      n,
      v,
    }))
    .sort((a, b) => b.v - a.v);
};

const ARTICLE_STATUS = {
  draft: 'Draft',
  review: 'Needs review',
  scheduled: 'Scheduled',
  published: 'Published',
};

export const articleStatus = (p) =>
  !p.on ? 'Off' : p.st === 'scheduled' && p.at <= currentTime() ? 'Published' : ARTICLE_STATUS[p.st];
export const invoiceTotal = (i) => i.items.reduce((a, x) => a + x.q * x.r, 0) * (1 + (+i.tax || 0) / 100);
export const invoiceStatus = (i) =>
  i.st === 'Paid'
    ? 'Paid'
    : i.st === 'Draft'
      ? 'Draft'
      : new Date(i.due + 'T23:59') < currentTime()
        ? 'Overdue'
        : 'Due';
export const userOf = (id) => app.db.users.find((u) => u.id === id);

export const clientOf = (id) =>
  app.db.clients.find((c) => c.id === id) || {
    n: 'No client',
  };
