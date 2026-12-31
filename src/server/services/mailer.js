import nodemailer from 'nodemailer';
import { config } from '../config';
import { patch, setting } from '../db/records';
import { readSecret } from './secrets';

const TIMEOUT = 15000;

/** Settings saved in the admin panel are used first. The SMTP_ variables are used when nothing is saved there. */
export function mailSettings() {
  const saved = setting('mail');
  const password = readSecret('smtp_password');
  if (saved.user && password) {
    return { ...saved, password, port: Number(saved.port), source: 'panel' };
  }
  if (config.mail.host) {
    const port = Number(config.mail.port);
    return { ...saved, ...config.mail, port, sec: port === 465 ? 'SSL' : 'STARTTLS', source: 'environment' };
  }
  return null;
}

export const isMailReady = () => {
  const mail = mailSettings();
  return !!mail && (mail.source === 'environment' || setting('mail').ok === true);
};

const transportFor = (mail) =>
  nodemailer.createTransport({
    host: mail.host,
    port: mail.port,
    secure: mail.sec === 'SSL',
    requireTLS: mail.sec === 'STARTTLS',
    ignoreTLS: mail.sec === 'None',
    auth: mail.user ? { user: mail.user, pass: mail.password } : undefined,
    connectionTimeout: TIMEOUT,
    greetingTimeout: TIMEOUT,
    socketTimeout: TIMEOUT * 2,
  });

export async function sendMail({ to, subject, html, text, attachments, headers }) {
  const mail = mailSettings();
  if (!mail) throw new Error('The mail server is not connected.');
  await transportFor(mail).sendMail({
    from: { name: mail.name, address: mail.from },
    replyTo: mail.reply || undefined,
    to,
    subject,
    html,
    text,
    attachments,
    headers,
  });
}

/** Connects to the mail server and sends a real message. The result decides whether mail is switched on. */
export async function testMail(recipient, message) {
  try {
    await sendMail({ to: recipient, ...message });
    patch('settings', 'mail', { ok: true });
    return { ok: true };
  } catch (error) {
    patch('settings', 'mail', { ok: false });
    return { ok: false, error: explain(error) };
  }
}

export function explain(error) {
  if (error.code === 'EAUTH') return 'The mail server refused the email address or the app password.';
  if (['ESOCKET', 'ECONNECTION', 'ETIMEDOUT', 'EDNS', 'ECONNREFUSED'].includes(error.code)) {
    return 'The mail server cannot be reached. Please check the server name, the port and the security type.';
  }
  return String(error.message || error).slice(0, 200);
}
