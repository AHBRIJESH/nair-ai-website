import { list, patch, setting } from '../db/records';
import { notify } from './activity';

const DAY = 24 * 60 * 60 * 1000;

/** Reminds the team about renewals and unpaid invoices. Each one is mentioned once. */
export function createReminders() {
  const note = setting('note');
  const now = Date.now();
  if (note.renew !== false) {
    for (const client of list('clients')) {
      const renewal = Date.parse(client.ren);
      if (client.st !== 'Active' || !renewal || client.remindedFor === client.ren) continue;
      const days = Math.ceil((renewal - now) / DAY);
      if (days > 30 || days < 0) continue;
      notify(`${client.n} renews in ${days} days`, 'clients/' + client.id);
      patch('clients', client.id, { remindedFor: client.ren });
    }
  }
  if (note.due !== false) {
    for (const invoice of list('invoices')) {
      if (invoice.st !== 'Sent' || invoice.reminded || Date.parse(invoice.due + 'T23:59') > now) continue;
      notify(`Invoice ${invoice.no} is overdue`, 'invoices/' + invoice.id);
      patch('invoices', invoice.id, { reminded: true });
    }
  }
}
