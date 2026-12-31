import preparedDrafts from '@/content/article-drafts.json';
import { config } from '../config';
import { list, newRecordId, patch, put, setting } from '../db/records';
import { HttpError } from '../http';
import { logActivity, notify } from './activity';

const PICTURES = ['art-guide', 'art-check', 'art-night', 'art-workshop', 'svc-training'];
const CATEGORIES = ['AI Strategy', 'AI Automation', 'AI Agents', 'Responsible AI', 'AI Training'];

const hasWritingService = () => !!(config.writer.url && config.writer.model);

/** Asks the connected writing service for an article. It must accept the common "chat completions" format. */
async function writeWithService(writer) {
  const titles = list('posts')
    .slice(0, 30)
    .map((post) => post.t);
  const response = await fetch(config.writer.url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${config.writer.key}` },
    signal: AbortSignal.timeout(90000),
    body: JSON.stringify({
      model: config.writer.model,
      messages: [
        {
          role: 'system',
          content:
            'You write short articles for the Journal of NAIR.AI, a company that helps small and large businesses use AI. ' +
            'Use plain English. Never invent numbers, clients, quotes or results. ' +
            'Answer only with JSON: {"title","category","summary","body"}. ' +
            `category is one of: ${CATEGORIES.join(', ')}. ` +
            'body has 180 to 350 words. Leave an empty line between paragraphs, start subheadings with "## " and list lines with "- ".',
        },
        {
          role: 'user',
          content: `Topics: ${writer.topics}. Style: ${writer.tone}. Do not repeat these titles: ${titles.join(' | ')}`,
        },
      ],
    }),
  });
  if (!response.ok) throw new Error(`The writing service answered with status ${response.status}.`);
  const answer = (await response.json()).choices?.[0]?.message?.content || '';
  const draft = JSON.parse(answer.slice(answer.indexOf('{'), answer.lastIndexOf('}') + 1));
  if (!draft.title || !draft.body) throw new Error('The writing service sent an incomplete article.');
  return { ...draft, category: CATEGORIES.includes(draft.category) ? draft.category : CATEGORIES[0] };
}

const nextPreparedDraft = () => {
  const used = new Set([...list('posts'), ...list('trash').map((item) => item.x)].map((post) => post.t));
  return preparedDrafts.find((draft) => !used.has(draft.title));
};

/** Writes one draft. It always waits for a person to read and approve it. */
export async function writeDraft(user) {
  const writer = setting('writer');
  const draft = hasWritingService() ? await writeWithService(writer) : nextPreparedDraft();
  if (!draft) {
    throw new HttpError(
      409,
      'Every prepared draft has been used. Connect a writing service, or write an article yourself.',
    );
  }
  const id = newRecordId('A');
  put('posts', id, {
    id,
    t: String(draft.title).slice(0, 160),
    cat: draft.category,
    sum: String(draft.summary || '').slice(0, 300),
    body: String(draft.body),
    img: PICTURES[writer.i % PICTURES.length],
    at: Date.now(),
    by: 'Daily writer',
    st: 'review',
    on: true,
  });
  patch('settings', 'writer', { i: writer.i + 1 });
  notify('Today’s article is ready for your review', 'journal/' + id);
  logActivity(user, {
    act: user ? 'Asked for a new draft' : 'Wrote today’s draft',
    tar: draft.title,
    mod: 'journal',
  });
  return id;
}

/** Runs every minute and writes one draft a day, at the time chosen on the Journal page. */
export async function writeDailyDraft() {
  const writer = setting('writer');
  if (!writer.on) return;
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/New_York',
    hourCycle: 'h23',
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(now);
  const [today, time] = parts.split(', ');
  if (writer.last === today || time < writer.time) return;
  patch('settings', 'writer', { last: today });
  if (!hasWritingService() && !nextPreparedDraft()) return;
  await writeDraft(null);
}
