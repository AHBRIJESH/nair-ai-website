import { api } from '../api';
import { escapeHtml, formatDateTime, timeAgo } from '../format';
import { LOGO } from '../icons';
import { can, need } from '../permissions';
import { actions, views } from '../registry';
import { render, shell } from '../shell';
import { app } from '../state';
import { eraseFromBin, log, refresh, reload, restoreFromBin, save } from '../store';
import { ask, box, button, field, head, table, tabs, tag, toast } from '../ui';
import { chooseFile, pickImg } from '../uploads';
import { TOURS } from './help';
import { dataView } from './storage';

export const SETTING_TABS = [
  ['brand', 'Brand and links'],
  ['mail', 'Mail server'],
  ['data', 'Database and files'],
  ['links2', 'Connections'],
  ['priv', 'Privacy and recording'],
  ['sec', 'Security'],
  ['help', 'Tour and videos'],
  ['bin', 'Bin'],
  ['back', 'Backup'],
];

views.settings = (t = 'brand') => {
  const s = app.db.settings,
    ed = can('settings', 2),
    sv = (x) => (ed ? `<button class="b pri" type="submit">${x || 'Save'}</button>` : ''),
    h = head('Settings', '') + tabs(SETTING_TABS, t, 'settings');
  if (t === 'brand')
    return (
      h +
      `<div class="g2">${box('Logo', `<div class="lgo">${s.brand.logo ? `<img src="${s.brand.logo}" alt="Current logo">` : LOGO}</div><p class="mut">One upload changes the logo in the header, the footer and every email.</p>${ed ? `<div class="row">${button('Upload a logo', 'logo', '', 'pri')}${s.brand.logo ? button('Use the original', 'logox') : ''}</div>` : ''}`)}${box(
        'Contact and social links',
        `<form data-form="links">${[
          ['email', 'Email'],
          ['phone', 'Phone'],
          ['address', 'Address'],
          ['linkedin', 'LinkedIn'],
          ['instagram', 'Instagram'],
          ['youtube', 'YouTube'],
          ['facebook', 'Facebook'],
          ['x', 'X'],
        ]
          .map((k) => field(k[1], k[0], s.links[k[0]]))
          .join('')}${sv('Save and publish')}</form>`,
      )}</div>`
    );
  if (t === 'mail') {
    const m = s.mail;
    return (
      h +
      `<div class="g2">${box(
        'Mail server (SMTP)',
        `<form data-form="mailc">${field('Provider', 'pre', m.pre, {
          opts: ['Gmail', 'Outlook', 'Zoho Mail', 'Other'],
        })}<div class="fg two">${field('Server', 'host', m.host)}${field('Port', 'port', m.port)}${field(
          'Security',
          'sec',
          m.sec,
          {
            opts: ['STARTTLS', 'SSL', 'None'],
          },
        )}${field('Your email address', 'user', m.user, {
          type: 'email',
          x: 'autocomplete="off"',
        })}</div>${field('App password', 'pw', '', {
          type: 'password',
          ph: m.hasPassword ? 'Saved. Leave empty to keep it.' : '',
          x: 'autocomplete="new-password"',
          help: 'Use an app password from your two-step verification page, never your normal password.',
        })}<div class="fg two">${field('Name people see', 'name', m.name)}${field('Address people see', 'from', m.from)}${field('Replies go to', 'reply', m.reply)}</div>${sv('Save and send a test')}${ed ? '' : ''}</form>`,
      )}${box('How it works', `<ol class="doc"><li>Turn on two-step verification in your email account.</li><li>Create an app password there.</li><li>Paste it here and save.</li><li>A test message arrives in your own mailbox.</li></ol><p class="mut">The password is stored encrypted on the server and is never shown again.</p><p>${m.ok ? tag('Connected', 'good') : tag('Not connected yet', 'warn')}</p>`)}</div>`
    );
  }
  if (t === 'data') return h + dataView(ed);
  if (t === 'links2')
    return (
      h +
      box(
        'Connections',
        `<div>${[
          ['Google Analytics', 'Detailed traffic numbers beside your own.'],
          ['Google Search Console', 'Clicks and positions in Google for the SEO page.'],
          ['Google or Outlook calendar', 'Two-way booking, so nobody books a busy hour.'],
          ['WhatsApp Business', 'Read and answer messages in Follow-ups.'],
          ['AI service for Nair and the daily writer', 'Free conversation and a new article draft each day.'],
          ['Payments', 'Let clients pay an invoice online.'],
        ]
          .map(
            (x) =>
              `<div class="ft"><div><b>${x[0]}</b><p>${x[1]}</p></div>${(app.db.want || []).includes(x[0]) ? tag('Requested', 'blue') : ed ? button('Request', 'want', x[0], 'sm') : tag('Not connected')}</div>`,
          )
          .join(
            '',
          )}</div><p class="mut">Each connection needs an account and a key. Request one here and it is noted for your developer.</p>`,
      )
    );
  if (t === 'priv')
    return (
      h +
      box(
        'Privacy and recording',
        `<form data-form="priv">${field('Record visits as a replay', 'rec', s.priv.rec ? '1' : '', {
          opts: [
            ['1', 'Yes, only for visitors who agree'],
            ['', 'No, never record'],
          ],
        })}${field('Delete visit records after', 'keep', s.priv.keep, {
          opts: [
            ['30', '30 days'],
            ['90', '90 days'],
            ['180', '6 months'],
            ['365', '1 year'],
          ],
        })}${field('Show the enquiry popup', 'popup', s.priv.popup ? '1' : '', {
          opts: [
            ['1', 'Yes'],
            ['', 'No'],
          ],
        })}${sv('Save and publish')}</form><p class="mut">Ask your lawyer to review recording and consent before launch.</p>`,
      )
    );
  if (t === 'sec')
    return (
      h +
      box(
        'Security',
        `<form data-form="sec">${field('Ask for a code after the password', 'two', s.sec.two ? '1' : '', {
          opts: [
            ['1', 'Yes, for everyone'],
            ['', 'No'],
          ],
        })}${field('Sign out after no activity', 'idle', s.sec.idle, {
          opts: [
            ['15', '15 minutes'],
            ['30', '30 minutes'],
            ['60', '1 hour'],
            ['240', '4 hours'],
          ],
        })}${field('Lock after wrong passwords', 'fails', s.sec.fails, {
          opts: ['3', '5', '10'],
        })}${sv()}</form>`,
      )
    );
  if (t === 'help')
    return (
      h +
      box(
        'Videos in Help',
        `<p class="mut">Each area has a short recorded video. Remove the ones you do not need. You can bring them back at any time.</p><div>${TOURS.map((x) => `<div class="ft"><div><b>${x.n}</b><p>${x.d}</p></div>${(app.db.novid || []).includes(x.id) ? tag('Removed') : tag('Shown', 'good')}${ed ? button((app.db.novid || []).includes(x.id) ? 'Bring back' : 'Remove', 'vtog', x.id, 'sm') : ''}</div>`).join('')}</div>`,
        button('Open Help', 'push', 'help', 'sm'),
      )
    );
  if (t === 'bin')
    return (
      h +
      box(
        'Bin',
        table(
          ['Item', 'Deleted by', 'When', ''],
          app.db.trash.map((x) => ({
            c: [
              `<b>${escapeHtml(x.n)}</b>`,
              escapeHtml(x.by),
              timeAgo(x.at),
              ed
                ? button('Restore', 'unbin', x.id, 'sm pri') + button('Delete for good', 'rebin', x.id, 'sm')
                : '',
            ],
          })),
          'The bin is empty.',
        ),
      )
    );
  return (
    h +
    `<div class="g2">${box('Backup', `<p>Save everything in this panel to a file, or bring a saved file back. The server also makes a copy of the database every night.</p><p class="mut">Last copy on the server: ${app.db.system.lastBackup ? formatDateTime(app.db.system.lastBackup) : 'none yet'}</p>${can('settings', 3) ? `<div class="row">${button('Download backup', 'bkup', '', 'pri', 'file')}${button('Restore from a file', 'bkin')}</div>` : ''}`)}${box('Sample data', `<p>${app.db.sample ? 'This panel also contains fictional people, visits and amounts that were added for a demonstration.' : 'Sample data is off. You see only what really happened.'}</p>${app.db.sample && can('settings', 3) ? `<div class="row">${button('Remove all sample data', 'clean', '', 'pri')}</div>` : ''}`)}</div>`
  );
};

actions.logo = () =>
  need('settings') &&
  pickImg((s, n) => {
    app.db.settings.brand.logo = s;
    log('Changed the logo', n, 'settings');
    save();
    render();
    toast('The new logo is live everywhere');
  }, 640);

actions.logox = () => {
  app.db.settings.brand.logo = '';
  log('Restored the original logo', 'NAIR.AI', 'settings');
  save();
  render();
};

actions.want = (n) => {
  app.db.want = [...(app.db.want || []), n];
  log('Requested a connection', n, 'settings');
  save();
  render();
  toast('Noted for your developer');
};

actions.vtog = (id) => {
  const s = new Set(app.db.novid || []);
  s.has(id) ? s.delete(id) : s.add(id);
  app.db.novid = [...s];
  log(s.has(id) ? 'Removed a help video' : 'Brought back a help video', id, 'settings');
  save();
  render();
};

actions.unbin = (id) => {
  const i = app.db.trash.findIndex((x) => x.id === id),
    t = app.db.trash[i];
  restoreFromBin(id);
  log('Restored', t.n, 'settings');
  save()
    .then(() => refresh())
    .then(() => {
      render();
      toast(t.n + ' is back');
    });
};

actions.rebin = (id) =>
  ask(
    'Delete for good?',
    'This cannot be undone.',
    () => {
      const t = app.db.trash.find((x) => x.id === id);
      eraseFromBin(id);
      log('Deleted for good', t.n, 'settings');
      save()
        .then(() => refresh())
        .then(render);
    },
    'Delete',
  );

actions.bkup = () => {
  location.href = '/api/admin/backup';
};

actions.bkin = () => {
  if (!need('settings', 3)) return;
  chooseFile('.json', async (file) => {
    let d;
    try {
      d = JSON.parse(await file.text());
    } catch (error) {
      return toast('This file is not a backup from this panel', 'bad');
    }
    ask(
      'Replace everything with this backup?',
      'What you have now will be replaced. A copy is made on the server first. People, permissions and logs stay as they are.',
      () => {
        api('/api/admin/backup', {
          method: 'PUT',
          json: d,
        })
          .then(async () => {
            await reload();
            shell();
            toast('Backup restored');
          })
          .catch((error) => toast(error.message, 'bad'));
      },
      'Replace',
    );
  });
};

actions.clean = () =>
  ask(
    'Remove all sample data?',
    'Fictional people, visits, invoices and messages are removed. Your pages, settings and real enquiries stay.',
    () => {
      api('/api/admin/sample', {
        method: 'DELETE',
      })
        .then(async () => {
          await reload();
          shell();
          toast('The sample data was removed');
        })
        .catch((error) => toast(error.message, 'bad'));
    },
    'Remove',
  );
