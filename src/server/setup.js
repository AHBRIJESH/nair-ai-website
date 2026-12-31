import starter from '@/content/starter.json';
import { defaultRoles } from '@/lib/permissions';
import { sql, transaction } from './db';
import { count, newRecordId, put } from './db/records';

const DAY = 24 * 60 * 60 * 1000;

/** Fills a new database with the content of the website. It does nothing when the content is already there. */
export function installStarterContent() {
  if (count('settings')) return;
  transaction(() => {
    const now = Date.now();
    Object.entries(starter.settings).forEach(([name, value]) => put('settings', name, value));
    defaultRoles().forEach((role) => put('roles', role.id, role));
    [...starter.articles]
      .map((article, index) => ({ ...article, at: now - (40 - index * 6) * DAY, likes: 0 }))
      .reverse()
      .forEach((article) => put('posts', article.id, article));
    starter.answers.forEach((answer) => put('qa', answer.id, answer));
    [...starter.media].reverse().forEach((picture) => put('media', picture.id, { ...picture, at: now }));
    starter.emailTemplates.forEach((template) => put('mails', template.id, template));
    starter.customPages.forEach((page) => put('xpages', page.id, page));
    starter.optionalPages.forEach((page) => put('hidden', page.p, page));
  });
}

/** Creates the owner when nobody has an account yet. */
export function createOwner({ name, email }) {
  const hasOwner = sql("SELECT 1 FROM users WHERE json_extract(data, '$.role') = 'owner'").get();
  if (hasOwner) return null;
  const id = newRecordId('U');
  return put('users', id, { id, n: name, em: email, role: 'owner', ti: 'Owner', st: 'Active' });
}
