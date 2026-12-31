# NAIR.AI website and admin panel

Next.js 16, React 19 and SQLite. One Node.js server runs the website, the admin panel, the API and the background work (emails, backups, scheduled articles).

## Run it on a server with Docker

You need a Linux server (for example Amazon EC2 with 2 GB of memory), Docker, and a domain that points to the server. Open ports 80 and 443.

```bash
cp .env.example .env
nano .env                      # fill in the values below
docker compose up -d --build
docker compose logs web        # shows the link for the owner's first password
```

Caddy receives the visitors and creates the HTTPS certificate by itself.

| Value in `.env`             | What to enter                                                             |
| --------------------------- | ------------------------------------------------------------------------- |
| `SITE_URL`                  | The full address, for example `https://nair.ai`                           |
| `SITE_DOMAIN`               | The domain only, for example `nair.ai`                                    |
| `OWNER_NAME`, `OWNER_EMAIL` | The first owner of the admin panel                                        |
| `APP_SECRET`                | A long random text: `openssl rand -hex 32`                                |
| `CHATBOT_URL`               | WebSocket address of the chat assistant                                   |
| `ALLOW_INDEXING`            | `true` only on the real website. Without it, search engines are kept away |

The admin panel is at `/admin`.

## First steps after the start

1. Open the owner link from the log and choose a password.
2. Go to **Settings, Mail server**, enter the email account with an app password, and save. A real test message is sent.
   Until this works, emails wait in the outbox and signing in needs only the password. After it works, every sign-in also asks for a code sent by email.
3. Go to **Users and roles** and add the team. Each person receives a link to choose a password.
4. Check **Settings, Brand and links** and **Site features**.
5. Set `ALLOW_INDEXING=true` when the website may appear in Google, then run `docker compose up -d`.

## Run it without Docker

You need Node.js 20.9 or newer. The SQLite driver may be compiled during the installation, so install the build tools first: `sudo apt install build-essential python3`.

```bash
cp .env.example .env
npm ci
npm run build
npm start                      # http://localhost:3000
```

`deploy/nair-ai.service` keeps it running with systemd, and `deploy/nginx.conf` is an example for Nginx.
The proxy must send the `Host` and `X-Forwarded-For` headers as shown there.

For development: `npm run dev`.

## Where things are

```
src/app                  Pages and API routes
  (site)                 The public website
  (admin)                The admin page
  api                    Public API, sign-in and admin API
src/components           The design of the website
  layout                 Header, footer, chat, popups
  sections               Larger parts used on several pages
  pages                  One component for each page
  site                   Parts that show records from the database
src/admin                The admin panel in the browser
  views                  One file for each area
  store.js               Loads, saves and refreshes the records
src/server               Everything that runs only on the server
  db                     Connection, tables and record access
  auth                   Passwords, sessions, codes
  admin                  State, permissions and saving
  services               Enquiries, visits, chat, mail, uploads, backups
  scheduler.js           Background work
src/content              Words and settings for a new database
scripts                  Commands listed below
```

The admin panel is a browser application inside one React component (`src/components/AdminPanel.jsx`). Its views return HTML and its buttons name their action in `data-a`.

### Words on the pages

The original words are in the components. When somebody changes a sentence in the admin panel, the new sentence is saved with the original as its key, and the lookups `t()`, `img()` and `link()` replace it while the page is made. If you change an original sentence in the code, a saved change of that sentence no longer applies.

### Data

The database is `nair.db` in `DATA_DIR`. Each collection is a table with the record as JSON. Short field names are used inside the records, for example `n` name, `em` email, `st` status, `at` time.

- Tables and migrations: `src/server/db/schema.js`. Add new migrations at the end of the list.
- All reading and writing goes through `src/server/db/records.js`.
- Permissions are checked on the server in `src/server/admin/rules.js`. The checks in the browser only hide buttons.

Run **one** copy of the server for each database. Live chat presence and request limits are kept in memory.

### Moving to PostgreSQL later

`npm run export-postgres > nair.sql` writes all tables and records as SQL for PostgreSQL. Then replace `db/index.js` and `db/records.js`. The PostgreSQL drivers are asynchronous, so the functions that call them need `await`.

## Commands

With Docker, use `docker compose exec web node scripts/<name>.mjs`.

| Command                                 | What it does                                                                            |
| --------------------------------------- | --------------------------------------------------------------------------------------- |
| `npm run password-link -- info@nair.ai` | Link to choose a new password. Add `--codes-off` if the emailed code cannot be received |
| `npm run backup`                        | Copies the database now                                                                 |
| `npm run demo-data`                     | Adds fictional records for a demonstration. Not for the real website                    |
| `npm run export-postgres`               | Writes the database as SQL for PostgreSQL                                               |

## Backups

The server copies the database every day into `DATA_DIR/backups` and keeps the copies for `BACKUP_KEEP_DAYS` days. These copies are on the same disk, so also save them somewhere else, for example with daily EBS snapshots or:

```bash
docker compose cp web:/data ./nair-data-copy
```

To restore a copy: stop the server, replace `nair.db` with the copy, delete `nair.db-wal` and `nair.db-shm` if they exist, and start the server again. Keep the `uploads` folder and the same `APP_SECRET`.

## Before the launch

- The chat assistant uses a secure WebSocket. Browsers refuse it when the certificate of its server is not valid, so check the certificate and its renewal. A domain name is safer than an IP address.
- Have a lawyer read the terms, the privacy policy and the cookie policy.
- The pages Pricing and Client stories stay hidden until they are published under **Website pages**.
- Article drafts come from a small prepared set until `WRITER_API_URL`, `WRITER_API_KEY` and `WRITER_MODEL` are set. A person always approves an article before it is published.
- The items under **Settings, Connections** (analytics, calendar, payments and others) are requests for a developer. They are not connected yet.
