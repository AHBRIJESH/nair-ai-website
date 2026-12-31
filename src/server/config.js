import path from 'node:path';

const text = (name, fallback = '') => (process.env[name] || fallback).trim();
const isOn = (name) => /^(1|true|yes|on)$/i.test(text(name));

/** Every setting that comes from the environment. See .env.example. */
export const config = {
  siteUrl: text('SITE_URL', 'http://localhost:3000').replace(/\/$/, ''),
  allowIndexing: isOn('ALLOW_INDEXING'),
  chatbotUrl: text('CHATBOT_URL'),
  dataDir: path.resolve(/* turbopackIgnore: true */ text('DATA_DIR', 'data')),
  secret: text('APP_SECRET'),
  backupKeepDays: Number(text('BACKUP_KEEP_DAYS', '14')) || 14,
  mail: {
    host: text('SMTP_HOST'),
    port: text('SMTP_PORT', '587'),
    user: text('SMTP_USER'),
    password: text('SMTP_PASSWORD'),
  },
  writer: {
    url: text('WRITER_API_URL'),
    key: text('WRITER_API_KEY'),
    model: text('WRITER_MODEL'),
  },
};

export const isSecureSite = config.siteUrl.startsWith('https://');
