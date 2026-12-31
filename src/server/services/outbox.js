import { createHmac, timingSafeEqual } from 'node:crypto';
import path from 'node:path';
import { config } from '../config';
import { findBy, get, list, newRecordId, patch, put, setting } from '../db/records';
import { sql } from '../db';
import { uploadPath } from './uploads';
import { layout, plainText } from './email-layout';
import { explain, isMailReady, sendMail } from './mailer';
import { readSecret, saveSecret } from './secrets';

const HOUR = 60 * 60 * 1000;
const MAX_TRIES = 5;
const BATCH = 20;
const TOO_OLD = 72 * HOUR;

/**
 * Every email waits in the outbox first and is sent in the background,
 * so a visitor never waits for the mail server and nothing is lost when it is not reachable.
 */
export function queueEmail(to, subject, message, options = {}) {
  const id = newRecordId('O');
  put('out', id, {
    id,
    to,
    sub: subject,
    at: Date.now(),
    sendAt: options.sendAt || 0,
    st: 'Waiting',
    tries: 0,
    message,
    ...options.extra,
  });
}

const templateMessage = (template) => ({
  heading: template.h,
  body: template.body,
  buttonText: template.bt,
  buttonLink: template.bl,
  file: template.file || '',
  fileName: template.fn || '',
});

export function sendTemplate(kind, to) {
  const template = list('mails').find((item) => item.k === kind);
  if (!template || !template.sub) return;
  queueEmail(to, template.sub, { ...templateMessage(template), unsubscribe: kind === 'subscribe' });
}

/** Tells the company about something new, if notifications are on. */
export function emailCompany(subject, lines, link) {
  if (setting('note').lead === false) return;
  queueEmail(setting('links').email, subject, {
    heading: subject,
    body: lines.filter(Boolean).join('\n\n'),
    buttonText: 'Open the admin panel',
    buttonLink: link,
  });
}

/** Puts one email per subscriber in the outbox when the time of a campaign has come. */
export function startCampaigns() {
  for (const campaign of list('camps')) {
    if (campaign.st !== 'Scheduled' || campaign.at > Date.now()) continue;
    const template = get('mails', campaign.m);
    const people = list('subs').filter((person) => person.on);
    if (template) {
      people.forEach((person) =>
        queueEmail(person.em, template.sub, { ...templateMessage(template), unsubscribe: true }),
      );
    }
    patch('camps', campaign.id, { st: template ? 'Sent' : 'Cancelled', to: people.length });
  }
}

/* ---------- unsubscribe links ---------- */
function linkKey() {
  let key = readSecret('unsubscribe_key');
  if (!key) {
    key = newRecordId('') + newRecordId('') + newRecordId('');
    saveSecret('unsubscribe_key', key);
  }
  return key;
}
const signature = (id) => createHmac('sha256', linkKey()).update(id).digest('hex').slice(0, 32);

function unsubscribeLink(email) {
  const person = findBy('subs', 'em', email)[0];
  return person ? `${config.siteUrl}/api/unsubscribe/${person.id}-${signature(person.id)}` : '';
}

export function unsubscribe(token) {
  const [id, given = ''] = String(token).split('-');
  const expected = signature(id);
  if (given.length !== expected.length || !timingSafeEqual(Buffer.from(given), Buffer.from(expected)))
    return false;
  return !!patch('subs', id, { on: false });
}

/* ---------- sending ---------- */
const KEY = Symbol.for('nair.outbox');
const state = (globalThis[KEY] ??= { isSending: false });

function attachmentsOf(message) {
  const files = [];
  if (message.file)
    files.push({ filename: message.fileName || path.basename(message.file), path: uploadPath(message.file) });
  if (message.calendar) {
    files.push({
      filename: 'meeting.ics',
      content: message.calendar,
      contentType: 'text/calendar; charset=utf-8; method=REQUEST',
    });
  }
  return files;
}

async function deliver(item) {
  const { message } = item;
  const leave = message.unsubscribe ? unsubscribeLink(item.to) : '';
  const footer = leave
    ? `<br>You receive this because you signed up. <a href="${leave}" style="color:#52617C">Unsubscribe</a>`
    : '';
  await sendMail({
    to: item.to,
    subject: item.sub,
    html: layout({ ...message, footer }),
    text: plainText(message) + (leave ? `\n\nUnsubscribe: ${leave}` : ''),
    attachments: attachmentsOf(message),
    headers: leave
      ? { 'List-Unsubscribe': `<${leave}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' }
      : undefined,
  });
}

export async function sendWaitingEmails() {
  if (state.isSending || !isMailReady()) return;
  state.isSending = true;
  try {
    const now = Date.now();
    const waiting = sql(
      `SELECT data FROM outbox
       WHERE json_extract(data, '$.st') = 'Waiting' AND json_extract(data, '$.sendAt') <= ?
       ORDER BY position LIMIT ?`,
    )
      .all(now, BATCH)
      .map((row) => JSON.parse(row.data));

    for (const item of waiting) {
      if (now - item.at > TOO_OLD) {
        patch('out', item.id, { st: 'Not sent', error: 'It waited for more than three days.' });
        continue;
      }
      try {
        await deliver(item);
        patch('out', item.id, { st: 'Sent', sentAt: Date.now(), error: '' });
      } catch (error) {
        const tries = item.tries + 1;
        const failed = tries >= MAX_TRIES;
        patch('out', item.id, {
          st: failed ? 'Not sent' : 'Waiting',
          tries,
          sendAt: Date.now() + 2 ** tries * 60000,
          error: explain(error),
        });
      }
    }
  } finally {
    state.isSending = false;
  }
}
