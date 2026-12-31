import { sql } from './db';
import { lastBackup, backupDatabase } from './services/backup';
import { writeDailyDraft } from './services/drafts';
import { sendWaitingEmails, startCampaigns } from './services/outbox';
import { createReminders } from './services/reminders';
import { removeOldVisits } from './services/visits';

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;

const removeExpired = () => {
  const now = Date.now();
  sql('DELETE FROM sign_in_codes WHERE expires_at < ?').run(now);
  sql('DELETE FROM password_links WHERE expires_at < ?').run(now);
  sql('DELETE FROM sessions WHERE active_at < ?').run(now - 24 * HOUR);
};

const nightlyBackup = async () => {
  if (Date.now() - lastBackup() > 24 * HOUR) await backupDatabase();
};

const JOBS = [
  { name: 'emails', every: 5 * SECOND, run: sendWaitingEmails },
  { name: 'campaigns', every: 30 * SECOND, run: startCampaigns },
  { name: 'daily draft', every: MINUTE, run: writeDailyDraft },
  { name: 'expired codes', every: 10 * MINUTE, run: removeExpired },
  { name: 'reminders', every: HOUR, run: createReminders },
  { name: 'old visits', every: 6 * HOUR, run: removeOldVisits },
  { name: 'backup', every: HOUR, run: nightlyBackup },
];

const KEY = Symbol.for('nair.scheduler');

/** Background work. It runs inside the web server, so no separate service is needed. */
export function startScheduler() {
  if (globalThis[KEY]) return;
  globalThis[KEY] = JOBS.map(({ name, every, run }) => {
    let isRunning = false;
    const work = async () => {
      if (isRunning) return;
      isRunning = true;
      try {
        await run();
      } catch (error) {
        console.error(`Background job "${name}" failed:`, error);
      } finally {
        isRunning = false;
      }
    };
    setTimeout(work, 3 * SECOND);
    const timer = setInterval(work, every);
    timer.unref();
    return timer;
  });
}
