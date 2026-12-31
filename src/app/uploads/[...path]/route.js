import fs from 'node:fs/promises';
import { HttpError, route } from '@/server/http';
import { typeOf, uploadPath } from '@/server/services/uploads';

/** Pictures and files uploaded in the admin panel. Their names never change, so browsers may keep them. */
export const GET = route(async (request, { path }) => {
  const file = uploadPath('/uploads/' + path.join('/'));
  const bytes = await fs.readFile(file).catch(() => {
    throw new HttpError(404, 'This file does not exist.');
  });
  const type = typeOf(file);
  return new Response(bytes, {
    headers: {
      'Content-Type': type,
      'Content-Length': String(bytes.length),
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
      // A picture in SVG format can contain scripts. This stops them from running.
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; img-src data:; sandbox",
      ...(type.startsWith('image/') || type === 'application/pdf'
        ? {}
        : { 'Content-Disposition': 'attachment' }),
    },
  });
});
