import { NextResponse } from 'next/server';
import { config } from './config';

/** An error with a message that is safe to show to the person using the site. */
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const MAX_JSON = 2 * 1024 * 1024;

export async function readJson(request, limit = MAX_JSON) {
  const text = await request.text();
  if (text.length > limit) throw new HttpError(413, 'That is too much text for one message.');
  try {
    const data = JSON.parse(text || '{}');
    if (data && typeof data === 'object' && !Array.isArray(data)) return data;
  } catch {
    // handled below
  }
  throw new HttpError(400, 'The request could not be read.');
}

/** The address added last comes from our own proxy, so a visitor cannot choose it. */
export const clientAddress = (request) =>
  (request.headers.get('x-forwarded-for') || '').split(',').pop().trim() || 'unknown';

/** Requests that change something must come from our own pages. */
function checkOrigin(request) {
  if (request.method === 'GET' || request.method === 'HEAD') return;
  const origin = request.headers.get('origin');
  if (!origin) return;
  const host = URL.canParse(origin) ? new URL(origin).host : '';
  if (host !== request.headers.get('host') && host !== new URL(config.siteUrl).host) {
    throw new HttpError(403, 'This request came from another website.');
  }
}

/** Wraps a route: checks where the request came from and turns errors into clear answers. */
export function route(handler) {
  return async (request, context) => {
    try {
      checkOrigin(request);
      const params = context?.params ? await context.params : {};
      const result = await handler(request, params);
      if (result instanceof Response) return result;
      return NextResponse.json(result ?? { ok: true }, { headers: { 'Cache-Control': 'no-store' } });
    } catch (error) {
      if (error instanceof HttpError)
        return NextResponse.json({ error: error.message }, { status: error.status });
      console.error(`[${request.method} ${new URL(request.url).pathname}]`, error);
      return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
    }
  };
}

const KEY = Symbol.for('nair.rate-limits');
const hits = (globalThis[KEY] ??= new Map());

/** Allows a number of requests from one address in a period. */
export function limitRate(request, name, { max, seconds }) {
  const now = Date.now();
  const key = `${name}:${clientAddress(request)}`;
  const entry = hits.get(key);
  if (!entry || entry.until < now) {
    if (hits.size > 20000) for (const [k, v] of hits) if (v.until < now) hits.delete(k);
    hits.set(key, { count: 1, until: now + seconds * 1000 });
    return;
  }
  entry.count += 1;
  if (entry.count > max) throw new HttpError(429, 'Too many requests. Please wait a moment and try again.');
}
