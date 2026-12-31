import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** This folder, even when a folder above it also contains a project. */
const root = path.dirname(fileURLToPath(import.meta.url));

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), geolocation=(), microphone=(self)' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
];

/** @type {import('next').NextConfig} */
export default {
  output: 'standalone',
  outputFileTracingRoot: root,
  turbopack: { root },
  poweredByHeader: false,
  serverExternalPackages: ['better-sqlite3', 'nodemailer'],
  outputFileTracingExcludes: { '/*': ['./data/**'] },
  headers: async () => [
    { source: '/:path*', headers: securityHeaders },
    {
      source: '/:folder(assets|fonts)/:path*',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }],
    },
    { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
  ],
};
