import { requireUser } from '@/server/auth/sessions';
import { patch } from '@/server/db/records';
import { HttpError, readJson, route } from '@/server/http';
import { logActivity } from '@/server/services/activity';
import { layout, plainText } from '@/server/services/email-layout';
import { testMail } from '@/server/services/mailer';
import { saveSecret } from '@/server/services/secrets';
import { cleanLine, isEmail } from '@/server/validate';

/** Saves the mail server, connects to it and sends a real test message to the person who is signed in. */
export const POST = route(async (request) => {
  const { user, need } = await requireUser();
  need('settings', 2);
  const input = await readJson(request);
  const mail = {
    pre: cleanLine(input.pre, 40),
    host: cleanLine(input.host, 200),
    port: cleanLine(input.port, 5),
    sec: ['STARTTLS', 'SSL', 'None'].includes(input.sec) ? input.sec : 'STARTTLS',
    user: cleanLine(input.user, 200),
    from: cleanLine(input.from, 200),
    name: cleanLine(input.name, 120),
    reply: cleanLine(input.reply, 200),
  };
  const missing = [];
  if (!mail.host) missing.push('server');
  if (!/^\d{2,5}$/.test(mail.port)) missing.push('port');
  if (!isEmail(mail.user)) missing.push('your email address');
  if (!isEmail(mail.from)) missing.push('the address people see');
  if (missing.length) throw new HttpError(400, 'Please check: ' + missing.join(', '));

  patch('settings', 'mail', { ...mail, ok: false });
  const password = typeof input.password === 'string' ? input.password.replace(/\s/g, '') : '';
  if (password) saveSecret('smtp_password', password);
  logActivity(user, { act: 'Changed the mail server', tar: mail.host, mod: 'settings' });

  const message = {
    heading: 'The mail server works',
    body: 'This is a test message from the NAIR.AI admin panel. Emails from the website are now sent through this account.',
  };
  return testMail(user.em, {
    subject: 'NAIR.AI test message',
    html: layout(message),
    text: plainText(message),
  });
});
