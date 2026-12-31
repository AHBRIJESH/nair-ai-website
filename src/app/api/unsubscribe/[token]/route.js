import { unsubscribe } from '@/server/services/outbox';
import { config } from '@/server/config';

const page = (heading, text, button = '') =>
  new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Newsletter | NAIR.AI</title></head>
<body style="margin:0;font:17px/1.6 Arial,sans-serif;color:#06142E;background:#EFF5FF"><main style="max-width:460px;margin:14vh auto;padding:36px;background:#fff;border-radius:18px"><h1 style="margin:0 0 10px">${heading}</h1><p>${text}</p>${button}<p><a href="${config.siteUrl}/">Go to the website</a></p></main></body></html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } },
  );

/** Mail programs open links to check them, so the page asks before anything changes. */
export const GET = () =>
  page(
    'Leave the newsletter?',
    'You will not receive the monthly email any more.',
    '<form method="post"><button style="background:#C8000F;color:#fff;border:0;border-radius:12px;padding:14px 22px;font:700 16px Arial;cursor:pointer">Yes, unsubscribe</button></form>',
  );

export async function POST(request, { params }) {
  const { token } = await params;
  return unsubscribe(token)
    ? page('You are unsubscribed', 'We will not send you the newsletter again.')
    : page('This link does not work', 'Please write to us and we will remove your address.');
}
