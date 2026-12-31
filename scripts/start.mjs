// /** Starts the built website. The data folder is resolved first, because the server changes its own folder. */
// import path from 'node:path';

// process.env.DATA_DIR = path.resolve(process.env.DATA_DIR || 'data');
// process.env.NODE_ENV = 'production';
// await import('../.next/standalone/server.js');


import path from 'node:path';

// Resolve persistent data directory
process.env.DATA_DIR = path.resolve(
  process.env.DATA_DIR || 'data'
);

// Production configuration
process.env.NODE_ENV = 'production';

// GoDaddy hosting configuration
process.env.HOSTNAME = '0.0.0.0';
process.env.PORT = process.env.PORT || '3000';

// Start Next.js standalone server
console.log('Starting NAIR.AI website...');
console.log('PORT:', process.env.PORT);
console.log('HOSTNAME:', process.env.HOSTNAME);
console.log('DATA_DIR:', process.env.DATA_DIR);

await import('../.next/standalone/server.js');