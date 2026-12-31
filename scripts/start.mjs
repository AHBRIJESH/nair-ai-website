/** Starts the built website. The data folder is resolved first, because the server changes its own folder. */
import path from 'node:path';

process.env.DATA_DIR = path.resolve(process.env.DATA_DIR || 'data');
process.env.NODE_ENV = 'production';
await import('../.next/standalone/server.js');
