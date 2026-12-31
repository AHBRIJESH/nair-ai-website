import fs from 'node:fs';

/** Next.js leaves pictures and styles out of the standalone folder. This puts them beside the server. */
fs.cpSync('public', '.next/standalone/public', { recursive: true });
fs.cpSync('.next/static', '.next/standalone/.next/static', { recursive: true });
