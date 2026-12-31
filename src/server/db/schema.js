/**
 * Collections of the admin panel. Each one is a table with the record as JSON.
 *   table    table name
 *   area     admin area whose permission protects the records
 *   newest   true when new records are shown first
 */
export const COLLECTIONS = {
  leads: { table: 'leads', area: 'crm', newest: true },
  props: { table: 'proposals', area: 'proposals', newest: true },
  tools: { table: 'tool_results', area: 'tools', newest: true },
  books: { table: 'bookings', area: 'bookings' },
  clients: { table: 'clients', area: 'clients', newest: true },
  projects: { table: 'projects', area: 'projects', newest: true },
  invoices: { table: 'invoices', area: 'invoices', newest: true },
  posts: { table: 'articles', area: 'journal', newest: true },
  comments: { table: 'comments', area: 'journal', newest: true },
  events: { table: 'events', area: 'events' },
  media: { table: 'media', area: 'media', newest: true },
  subs: { table: 'subscribers', area: 'news', newest: true },
  mails: { table: 'email_templates', area: 'news' },
  camps: { table: 'campaigns', area: 'news', newest: true },
  out: { table: 'outbox', area: 'news', newest: true },
  qa: { table: 'answers', area: 'nair' },
  miss: { table: 'open_questions', area: 'nair', newest: true },
  talks: { table: 'conversations', area: 'nair', newest: true },
  xpages: { table: 'custom_pages', area: 'pages' },
  hidden: { table: 'optional_pages', area: 'pages' },
  hist: { table: 'page_history', area: 'pages', newest: true },
  people: { table: 'team_members', area: 'site' },
  logos: { table: 'partner_logos', area: 'site' },
  consents: { table: 'consent_records', area: 'consent', newest: true },
  dreq: { table: 'data_requests', area: 'consent', newest: true },
  visits: { table: 'visits', area: 'sessions', newest: true },
  users: { table: 'users', area: 'users' },
  roles: { table: 'roles', area: 'users' },
  audit: { table: 'activity_log', area: 'audit', newest: true },
  logins: { table: 'sign_ins', area: 'audit', newest: true },
  notes: { table: 'notifications', area: '', newest: true },
  trash: { table: 'recycle_bin', area: 'settings', newest: true },
};

/** Named values: one row per page address or per group of settings. */
export const MAPS = {
  draft: { table: 'page_drafts', area: 'pages' },
  live: { table: 'page_content', area: 'pages' },
  seo: { table: 'page_search', area: 'seo' },
  settings: { table: 'settings', area: 'settings' },
  forms: { table: 'form_counts', area: 'forms' },
};

export const ALL_TABLES = { ...COLLECTIONS, ...MAPS };

const recordTable = (name) => `
  CREATE TABLE ${name} (
    id         TEXT PRIMARY KEY,
    data       TEXT NOT NULL CHECK (json_valid(data)),
    position   INTEGER NOT NULL,
    revision   INTEGER NOT NULL,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  );
  CREATE INDEX ${name}_revision ON ${name} (revision);
  CREATE INDEX ${name}_position ON ${name} (position);`;

/** Migrations run once, in order. Add new ones at the end and never change an old one. */
export const MIGRATIONS = [
  [
    ...Object.values(ALL_TABLES).map(({ table }) => recordTable(table)),
    `
  CREATE TABLE counters (name TEXT PRIMARY KEY, value INTEGER NOT NULL);
  INSERT INTO counters VALUES ('revision', 0), ('position', 0);

  CREATE TABLE deleted_records (
    collection TEXT NOT NULL,
    id         TEXT NOT NULL,
    revision   INTEGER NOT NULL,
    PRIMARY KEY (collection, id)
  );

  CREATE TABLE credentials (
    user_id       TEXT PRIMARY KEY REFERENCES users (id) ON DELETE CASCADE,
    password_hash TEXT NOT NULL,
    updated_at    INTEGER NOT NULL
  );

  CREATE TABLE sessions (
    token_hash TEXT PRIMARY KEY,
    user_id    TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    sign_in_id TEXT,
    created_at INTEGER NOT NULL,
    active_at  INTEGER NOT NULL
  );
  CREATE INDEX sessions_user ON sessions (user_id);

  CREATE TABLE sign_in_codes (
    token_hash TEXT PRIMARY KEY,
    user_id    TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    code_hash  TEXT NOT NULL,
    tries      INTEGER NOT NULL DEFAULT 0,
    expires_at INTEGER NOT NULL
  );

  CREATE TABLE password_links (
    token_hash TEXT PRIMARY KEY,
    user_id    TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL
  );

  CREATE TABLE failed_sign_ins (
    email        TEXT PRIMARY KEY,
    count        INTEGER NOT NULL,
    locked_until INTEGER NOT NULL
  );

  CREATE TABLE secrets (name TEXT PRIMARY KEY, value TEXT NOT NULL);

  CREATE TABLE notifications_seen (
    user_id  TEXT PRIMARY KEY REFERENCES users (id) ON DELETE CASCADE,
    position INTEGER NOT NULL
  );

  CREATE UNIQUE INDEX users_email ON users (lower(json_extract(data, '$.em')));
  CREATE INDEX leads_email ON leads (json_extract(data, '$.em'));
  CREATE UNIQUE INDEX subscribers_email ON subscribers (lower(json_extract(data, '$.em')));
  CREATE INDEX bookings_time ON bookings (json_extract(data, '$.at'));
  CREATE INDEX visits_time ON visits (json_extract(data, '$.at'));
  CREATE INDEX outbox_status ON outbox (json_extract(data, '$.st'));`,
  ].join('\n'),
];
