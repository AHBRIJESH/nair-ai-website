import { moveToBin } from '../bin';
import { escapeHtml, newId } from '../format';
import { can, need } from '../permissions';
import { actions, views } from '../registry';
import { render } from '../shell';
import { app } from '../state';
import { log, save } from '../store';
import { box, button, field, head, modal, modalValues, table, toast, toggle } from '../ui';
import { pickFile, pickImg } from '../uploads';

views.site = () => {
  const f = app.db.settings.feat,
    ed = can('site', 2),
    row = (k, t, d, x = '') =>
      `<div class="ft"><div><b>${t}</b><p>${d}</p>${f[k] && x ? x : ''}</div>${can('site', 3) ? toggle(f[k], 'fon', k, t) : f[k] ? 'On' : 'Off'}</div>`;
  return (
    head('Site features', 'Turn parts of the website on or off without a developer.') +
    `<div class="g2">${box('Features', row('nair', 'Nair assistant', 'The character in the corner of every page.') + row('hand', 'Talk to a person in the chat', 'A visitor can ask for a person, and your team answers in the same chat.') + row('bar', 'Message at the top', 'One line above the menu, for news or an offer.') + row('wa', 'WhatsApp button', 'Opens a WhatsApp chat with your number.') + row('bro', 'Brochure download', 'A download button in the footer.'))}${box(
      'Details',
      `<form data-form="feat">${field('Message at the top', 'bart', f.bart)}${field('Its link', 'barl', f.barl)}${field(
        'WhatsApp number, with country code',
        'wan',
        f.wan,
        {
          ph: '12125550100',
        },
      )}${field('Show the enquiry popup after', 'delay', f.delay, {
        opts: [
          ['15', '15 seconds'],
          ['30', '30 seconds'],
          ['60', '1 minute'],
          ['0', 'Never'],
        ],
      })}<div class="swr"><span>${f.brof ? 'Brochure: ' + escapeHtml(f.bron) : 'No brochure uploaded'}</span>${ed ? button('Upload brochure', 'fbro', '', 'sm') : ''}</div>${ed ? '<button class="b pri" type="submit">Save and publish</button>' : ''}</form>`,
    )}</div><div class="g2">${box(
      'Team members',
      table(
        ['Person', 'Role', 'On About Us', ''],
        app.db.people.map((p) => ({
          c: [
            `<b>${escapeHtml(p.n)}</b>`,
            escapeHtml(p.r),
            ed ? toggle(p.on, 'pon', p.id, 'Show ' + p.n) : '',
            ed ? button('Edit', 'ppl', p.id, 'sm') + button('Remove', 'pplx', p.id, 'sm') : '',
          ],
        })),
        'No profiles yet. Add only approved names, roles and photos.',
      ),
      ed ? button('Add a person', 'ppl', '', 'sm', 'plus') : '',
    )}${box(
      'Certificates and partners',
      table(
        ['Name', 'On About Us', ''],
        app.db.logos.map((p) => ({
          c: [
            `<b>${escapeHtml(p.n)}</b>`,
            ed ? toggle(p.on, 'lon', p.id, 'Show ' + p.n) : '',
            ed ? button('Remove', 'lox', p.id, 'sm') : '',
          ],
        })),
        'Nothing yet. Add only what has been confirmed.',
      ),
      ed ? button('Add a logo', 'lonew', '', 'sm', 'plus') : '',
    )}</div>`
  );
};

actions.fon = (k) => {
  if (!need('site', 3)) return;
  const f = app.db.settings.feat;
  if (k === 'wa' && !f.wa && !/^\d{8,15}$/.test(f.wan)) return toast('Save a WhatsApp number first', 'bad');
  if (k === 'bro' && !f.bro && !f.brof) return toast('Upload a brochure first', 'bad');
  f[k] = !f[k];
  log(
    f[k] ? 'Turned on' : 'Turned off',
    {
      nair: 'Nair assistant',
      hand: 'Talk to a person',
      bar: 'Message at the top',
      wa: 'WhatsApp button',
      bro: 'Brochure download',
    }[k],
    'site',
  );
  save();
  render();
};

actions.fbro = () =>
  pickFile((d, n) => {
    const f = app.db.settings.feat;
    f.brof = d;
    f.bron = n;
    log('Uploaded a brochure', n, 'site');
    save();
    render();
  });

actions.ppl = (id) => {
  const p = app.db.people.find((x) => x.id === id) || {};
  modal(
    id ? 'Edit person' : 'Add a person',
    field('Name', 'n', p.n || '') +
      field('Role', 'r', p.r || '') +
      field('Short introduction', 'd', p.d || '', {
        area: 3,
      }) +
      field('Photo address, optional', 'img', p.img || '', {
        help: 'Upload the photo in the Media library, then copy its address.',
      }),
    () => {
      const v = modalValues();
      if (!v.n.trim()) return (toast('Please enter a name', 'bad'), false);
      id
        ? Object.assign(p, v)
        : app.db.people.push({
            id: newId('H'),
            ...v,
            on: false,
          });
      log(id ? 'Edited a profile' : 'Added a profile', v.n, 'site');
      save();
      render();
      return true;
    },
  );
};

actions.pon = (id) => {
  if (!need('site', 3)) return;
  const p = app.db.people.find((x) => x.id === id);
  p.on = !p.on;
  log(p.on ? 'Showed a profile' : 'Hid a profile', p.n, 'site');
  save();
  render();
};

actions.pplx = (id) => {
  const i = app.db.people.findIndex((x) => x.id === id);
  moveToBin('people', i, app.db.people[i].n);
  render();
};

actions.lonew = () =>
  pickImg((s, n) => {
    app.db.logos.push({
      id: newId('G'),
      n: n.replace(/\.\w+$/, ''),
      src: s,
      on: false,
    });
    log('Added a logo', n, 'site');
    save();
    render();
  }, 400);

actions.lon = (id) => {
  if (!need('site', 3)) return;
  const p = app.db.logos.find((x) => x.id === id);
  p.on = !p.on;
  save();
  render();
};

actions.lox = (id) => {
  const i = app.db.logos.findIndex((x) => x.id === id);
  moveToBin('logos', i, app.db.logos[i].n);
  render();
};
