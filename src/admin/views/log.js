import { AREA_NAMES } from '@/lib/permissions';
import { api } from '../api';
import { donut } from '../charts';
import { DAY, currentTime, escapeHtml, formatDate, formatDateTime, formatDuration, newId } from '../format';
import { can } from '../permissions';
import { userOf } from '../records';
import { actions, views } from '../registry';
import { render } from '../shell';
import { app } from '../state';
import { log, refresh, save } from '../store';
import {
  ask,
  avatar,
  box,
  button,
  downloadCsv,
  downloadText,
  field,
  head,
  modal,
  modalValues,
  statusTag,
  table,
  tabs,
  tag,
  toast,
} from '../ui';

views.audit = (t = 'all') => {
  const q = (app.view.aq || '').toLowerCase(),
    h =
      head(
        'Activity log',
        'Who did what, and when. Nobody can edit or delete these lines.',
        button('Export', 'csvaud', '', '', 'file'),
      ) +
      tabs(
        [
          ['all', 'Actions'],
          ['logins', 'Sign-ins'],
        ],
        t,
        'audit',
      );
  if (t === 'logins')
    return (
      h +
      box(
        '',
        table(
          ['Person', 'Signed in', 'Signed out', 'Stayed', 'Device', 'Result'],
          app.db.logins.map((l) => ({
            c: [
              `<b>${escapeHtml(
                (
                  userOf(l.u) || {
                    n: l.em || 'Unknown',
                  }
                ).n,
              )}</b>`,
              formatDateTime(l.in),
              l.out ? formatDateTime(l.out) : l.ok ? 'Still signed in' : '',
              l.out ? formatDuration((l.out - l.in) / 1e3) : '',
              escapeHtml(l.dev),
              l.ok ? tag('Signed in', 'good') : tag('Refused', 'bad'),
            ],
          })),
        ),
      )
    );
  const u = app.view.au || '',
    L = app.db.audit.filter(
      (a) => (!u || a.u === u) && (!q || (a.act + a.tar + a.n).toLowerCase().includes(q)),
    ),
    n = app.view.an || 40;
  return (
    h +
    box(
      '',
      `<div class="bar"><input type="search" id="aq" data-q="aq" value="${escapeHtml(app.view.aq || '')}" placeholder="Search actions" aria-label="Search actions"><select data-sel="au" aria-label="Person"><option value="">Everyone</option>${app.db.users.map((x) => `<option value="${x.id}"${x.id === u ? ' selected' : ''}>${escapeHtml(x.n)}</option>`).join('')}</select><span class="mut">${L.length} actions</span></div>` +
        table(
          ['Person', 'Action', 'On', 'Area', 'When'],
          L.slice(0, n).map((a) => ({
            c: [
              `<span class="who">${avatar(
                userOf(a.u) || {
                  n: a.n,
                },
                28,
              )}${escapeHtml(a.n)}</span>`,
              escapeHtml(a.act),
              `<b>${escapeHtml(a.tar)}</b>${a.det ? `<small>${escapeHtml(a.det)}</small>` : ''}`,
              escapeHtml(AREA_NAMES[a.mod] || a.mod || ''),
              formatDateTime(a.at),
            ],
          })),
        ) +
        (L.length > n ? `<p class="ctr">${button('Show more', 'amore')}</p>` : ''),
    )
  );
};

actions.amore = () => {
  app.view.an = (app.view.an || 40) + 80;
  render();
};

actions.csvaud = () =>
  downloadCsv(
    'activity-log',
    ['When', 'Person', 'Action', 'On', 'Area'],
    app.db.audit.map((a) => [new Date(a.at).toISOString(), a.n, a.act, a.tar, AREA_NAMES[a.mod] || a.mod]),
  );

views.consent = (t = 'log') => {
  const C = app.db.consents,
    y = C.filter((c) => c.rec).length,
    h =
      head(
        'Consent records',
        'Proof of what each visitor agreed to, and requests to remove their data.',
        t === 'log'
          ? button('Export', 'csvcon', '', '', 'file')
          : can('consent', 2)
            ? button('Add a request', 'dadd', '', 'pri', 'plus')
            : '',
      ) +
      tabs(
        [
          ['log', 'Cookie choices'],
          ['data', 'Data requests'],
        ],
        t,
        'consent',
      );
  if (t === 'data')
    return (
      h +
      box(
        'Requests to see or delete data',
        table(
          ['Person', 'Request', 'Received', 'Answer by', 'Status', ''],
          app.db.dreq.map((d) => ({
            c: [
              `<b>${escapeHtml(d.em)}</b>`,
              escapeHtml(d.k),
              formatDate(d.at),
              formatDate(d.at + 30 * DAY),
              statusTag(d.done ? 'Confirmed' : 'Waiting'),
              d.done || !can('consent', 3)
                ? ''
                : button(
                    d.k === 'Delete my data' ? 'Delete everything' : 'Prepare a copy',
                    'ddo',
                    d.id,
                    'sm pri',
                  ),
            ],
          })),
          'No requests. When a visitor asks, add the request here so it is answered on time.',
        ),
      )
    );
  return (
    h +
    `<div class="g21">${box(
      '',
      table(
        ['Visitor', 'Analytics', 'Recording', 'Policy', 'When'],
        C.slice(0, 60).map((c) => ({
          c: [
            `<code>${escapeHtml(c.id)}</code>`,
            c.an ? tag('Yes', 'good') : tag('No'),
            c.rec ? tag('Yes', 'good') : tag('No'),
            escapeHtml(c.ver || ''),
            formatDateTime(c.at),
          ],
        })),
        'No choices recorded yet.',
      ),
    )}${box(
      'Choices',
      donut(
        [
          {
            n: 'Agreed to all',
            v: y,
          },
          {
            n: 'Analytics only',
            v: C.filter((c) => c.an && !c.rec).length,
          },
          {
            n: 'Refused',
            v: C.filter((c) => !c.an && !c.rec).length,
          },
        ],
        {
          u: 'choices',
        },
      ),
    )}</div>`
  );
};

actions.csvcon = () =>
  downloadCsv(
    'consent-records',
    ['Visitor', 'Analytics', 'Recording', 'Policy', 'When'],
    app.db.consents.map((c) => [
      c.id,
      c.an ? 'Yes' : 'No',
      c.rec ? 'Yes' : 'No',
      c.ver,
      new Date(c.at).toISOString(),
    ]),
  );

actions.dadd = () =>
  modal(
    'Add a data request',
    field('Email of the person', 'em', '', {
      type: 'email',
    }) +
      field('What they ask', 'k', 'Delete my data', {
        opts: ['Delete my data', 'Send me a copy'],
      }),
    () => {
      const v = modalValues();
      if (!v.em.trim()) return (toast('Please enter an email', 'bad'), false);
      app.db.dreq.unshift({
        id: newId('D'),
        ...v,
        at: currentTime(),
      });
      log('Added a data request', v.em, 'consent');
      save();
      render();
      return true;
    },
    'Add',
  );

const answer = (id) =>
  api('/api/admin/data-requests/' + id, {
    method: 'POST',
  })
    .then(async (r) => {
      if (!r.deleted) downloadText('data-copy.json', JSON.stringify(r.records, null, 1), 'application/json');
      await refresh();
      render();
      toast(r.deleted ? 'The data was deleted' : 'Copy downloaded');
    })
    .catch((error) => toast(error.message, 'bad'));

actions.ddo = (id) => {
  const d = app.db.dreq.find((x) => x.id === id);
  if (d.k !== 'Delete my data') return answer(id);
  ask(
    'Delete everything about this person?',
    `Follow-ups, bookings, seats, conversations, visits, emails and the newsletter entry of ${escapeHtml(d.em)} will be removed. This cannot be undone.`,
    () => answer(id),
    'Delete everything',
  );
};
