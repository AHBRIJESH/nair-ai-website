import { columnChart, donut } from '../charts';
import { find, findAll } from '../dom';
import { DAY, currentTime, escapeHtml, formatDate, isoDay, money, newId, timeAgo } from '../format';
import { can, need } from '../permissions';
import { printDoc } from '../print';
import { clientOf, invoiceStatus, invoiceTotal } from '../records';
import { actions, views } from '../registry';
import { go } from '../router';
import { render } from '../shell';
import { app } from '../state';
import { log, note, save } from '../store';
import {
  avatar,
  box,
  button,
  downloadCsv,
  field,
  head,
  modal,
  modalValues,
  statusTag,
  table,
  toast,
} from '../ui';
import { monthly } from './dashboard';
import { items, readDocument } from './sales';
import { missingView } from './visits';

views.clients = (id) => {
  if (!id) {
    const A = app.db.clients.filter((c) => c.st === 'Active');
    return (
      head(
        'Clients',
        'Who you work with, what they pay each month and when they renew.',
        can('clients', 2) ? button('Add a client', 'cadd', '', 'pri', 'plus') : '',
      ) +
      `<div class="kpis sm"><div class="kpi"><span>Active clients</span><b>${A.length}</b></div><div class="kpi"><span>Monthly care plans</span><b>${money(A.reduce((a, c) => a + (+c.plan || 0), 0))}</b></div><div class="kpi"><span>Renewing within 30 days</span><b>${A.filter((c) => new Date(c.ren) < currentTime() + 30 * DAY).length}</b></div></div>` +
      box(
        '',
        table(
          ['Client', 'Service', 'Status', '>Care plan', 'Renews', '>Received'],
          app.db.clients.map((c) => ({
            p: 'clients/' + c.id,
            c: [
              `<b>${escapeHtml(c.n)}</b><small>${escapeHtml(c.who)}</small>`,
              escapeHtml(c.svc),
              statusTag(c.st),
              money(c.plan) + ' a month',
              `<span class="${new Date(c.ren) < currentTime() ? 'late' : ''}">${formatDate(c.ren + 'T12:00')}</span>`,
              money(
                app.db.invoices
                  .filter((i) => i.cl === c.id && i.st === 'Paid')
                  .reduce((a, i) => a + invoiceTotal(i), 0),
              ),
            ],
          })),
        ),
      )
    );
  }
  const c = app.db.clients.find((x) => x.id === id);
  if (!c) return missingView('This client was removed.', 'clients');
  const V_ = app.db.invoices.filter((i) => i.cl === id),
    P = app.db.projects.filter((p) => p.cl === id),
    ed = can('clients', 2);
  return (
    head(
      escapeHtml(c.n),
      `${statusTag(c.st)} ${escapeHtml(c.who)}, ${escapeHtml(c.em)}`,
      can('invoices', 2) ? button('New invoice', 'inew', id, 'pri', 'plus') : '',
    ) +
    `<div class="kpis sm"><div class="kpi"><span>Received so far</span><b>${money(V_.filter((i) => i.st === 'Paid').reduce((a, i) => a + invoiceTotal(i), 0))}</b></div><div class="kpi"><span>Still to pay</span><b>${money(V_.filter((i) => i.st === 'Sent').reduce((a, i) => a + invoiceTotal(i), 0))}</b></div><div class="kpi"><span>Client since</span><b>${formatDate(
      c.at,
      {
        month: 'short',
        year: 'numeric',
      },
    )}</b></div></div><div class="g21"><div>${box(
      'Maintenance log',
      (ed
        ? `<div class="nt"><textarea id="cn" rows="2" placeholder="What was checked, changed or agreed?" aria-label="Maintenance note"></textarea>${button('Save entry', 'cnote', id, 'pri')}</div>`
        : '') +
        `<ul class="act pad">${c.log
          .map(
            (x) =>
              `<li>${avatar(
                {
                  n: x.n,
                },
                30,
              )}<span>${escapeHtml(x.t)}<small>${escapeHtml(x.n)}, ${timeAgo(x.at)}</small></span></li>`,
          )
          .join('')}</ul>`,
    )}${box(
      'Projects',
      table(
        ['Project', 'Progress', 'Due'],
        P.map((p) => ({
          p: 'projects/' + p.id,
          c: [`<b>${escapeHtml(p.n)}</b>`, progressBar(p), formatDate(p.due + 'T12:00')],
        })),
        'No projects yet.',
      ),
    )}${
      can('invoices')
        ? box(
            'Invoices',
            table(
              ['Number', 'Status', '>Amount', 'Due'],
              V_.map((i) => ({
                p: 'invoices/' + i.id,
                c: [
                  `<b>${i.no}</b>`,
                  statusTag(invoiceStatus(i)),
                  money(invoiceTotal(i)),
                  formatDate(i.due + 'T12:00'),
                ],
              })),
              'No invoices yet.',
            ),
          )
        : ''
    }</div>${box(
      'Details',
      `<form data-form="client" data-id="${id}">${field('Company', 'n', c.n)}${field('Contact person', 'who', c.who)}${field('Email', 'em', c.em)}${field('Industry', 'ind', c.ind)}${field('Service', 'svc', c.svc)}${field(
        'Status',
        'st',
        c.st,
        {
          opts: ['Active', 'Paused', 'Ended'],
        },
      )}${field('Care plan, dollars a month', 'plan', c.plan, {
        type: 'number',
      })}${field('Renews on', 'ren', c.ren, {
        type: 'date',
      })}${ed ? '<button class="b pri" type="submit">Save details</button>' : ''}</form>`,
    )}</div>`
  );
};

const progressBar = (p) => {
  const n = p.tasks.length ? Math.round((p.tasks.filter((t) => t.ok).length / p.tasks.length) * 100) : 0;
  return `<span class="prg"><em><i style="width:${n}%"></i></em>${n}%</span>`;
};

actions.cadd = () =>
  need('clients') &&
  modal(
    'Add a client',
    field('Company', 'n', '') +
      field('Contact person', 'who', '') +
      field('Email', 'em', '') +
      field('Service', 'svc', '') +
      field('Care plan, dollars a month', 'plan', 0, {
        type: 'number',
      }),
    () => {
      const v = modalValues();
      if (!v.n.trim()) return (toast('Please enter a company', 'bad'), false);
      const c = {
        id: newId('C'),
        ...v,
        ind: '',
        st: 'Active',
        ren: isoDay(currentTime() + 365 * DAY),
        at: currentTime(),
        log: [
          {
            at: currentTime(),
            t: 'Client added',
            n: app.user.n,
          },
        ],
      };
      app.db.clients.unshift(c);
      log('Added a client', c.n, 'clients');
      save();
      go('clients/' + c.id, 'push');
      return true;
    },
    'Add',
  );

actions.cnote = (id) => {
  const t = find('#cn').value.trim();
  if (!t) return toast('Write an entry first', 'bad');
  const c = clientOf(id);
  c.log.unshift({
    at: currentTime(),
    t,
    n: app.user.n,
  });
  log('Added a maintenance entry', c.n, 'clients');
  save();
  render();
  toast('Entry saved');
};

views.projects = (id) => {
  if (!id)
    return (
      head(
        'Projects',
        'Small and simple: what is agreed, what is done and when it is due.',
        can('projects', 2) ? button('New project', 'jadd', '', 'pri', 'plus') : '',
      ) +
      box(
        '',
        table(
          ['Project', 'Client', 'Status', 'Progress', 'Due'],
          app.db.projects.map((p) => ({
            p: 'projects/' + p.id,
            c: [
              `<b>${escapeHtml(p.n)}</b>`,
              escapeHtml(clientOf(p.cl).n),
              statusTag(p.st),
              progressBar(p),
              formatDate(p.due + 'T12:00'),
            ],
          })),
        ),
      )
    );
  const p = app.db.projects.find((x) => x.id === id);
  if (!p) return missingView('This project was removed.', 'projects');
  const ed = can('projects', 2);
  return (
    head(
      escapeHtml(p.n),
      `${statusTag(p.st)} ${escapeHtml(clientOf(p.cl).n)}. Due ${formatDate(p.due + 'T12:00')}`,
      button('Open client', 'push', 'clients/' + p.cl),
    ) +
    `<div class="g21">${box('Tasks', `<ul class="tasks">${p.tasks.map((t, i) => `<li><label><input type="checkbox" data-task="${i}" ${t.ok ? 'checked' : ''} ${ed ? '' : 'disabled'}><span>${escapeHtml(t.t)}</span></label></li>`).join('')}</ul>${ed ? `<div class="nt"><input id="pt" placeholder="Add a task" aria-label="New task">${button('Add', 'tadd', id, 'pri')}</div>` : ''}`)}${box(
      'Progress',
      `<div class="big">${progressBar(p)}</div><form data-form="project" data-id="${id}">${field(
        'Status',
        'st',
        p.st,
        {
          opts: ['Active', 'Paused', 'Ended'],
        },
      )}${field('Due', 'due', p.due, {
        type: 'date',
      })}${ed ? '<button class="b pri" type="submit">Save</button>' : ''}</form>`,
    )}</div>`
  );
};

actions.jadd = () =>
  need('projects') &&
  modal(
    'New project',
    field('Name', 'n', '') +
      field('Client', 'cl', '', {
        opts: app.db.clients.map((c) => [c.id, c.n]),
      }) +
      field('Due', 'due', isoDay(currentTime() + 30 * DAY), {
        type: 'date',
      }),
    () => {
      const v = modalValues();
      if (!v.n.trim()) return (toast('Please enter a name', 'bad'), false);
      const p = {
        id: newId('P'),
        ...v,
        st: 'Active',
        tasks: [
          {
            t: 'Agree the scope',
            ok: 0,
          },
        ],
      };
      app.db.projects.unshift(p);
      log('Added a project', p.n, 'projects');
      save();
      go('projects/' + p.id, 'push');
      return true;
    },
    'Create',
  );

actions.tadd = (id) => {
  const t = find('#pt').value.trim();
  if (!t) return;
  app.db.projects
    .find((p) => p.id === id)
    .tasks.push({
      t,
      ok: 0,
    });
  save();
  render();
};

views.invoices = (id) => {
  if (!id) {
    const m = monthly(),
      O = app.db.invoices.filter((i) => i.st === 'Sent'),
      od = O.filter((i) => invoiceStatus(i) === 'Overdue'),
      yr = app.db.invoices
        .filter((i) => i.paid && new Date(i.paid).getFullYear() === new Date().getFullYear())
        .reduce((a, i) => a + invoiceTotal(i), 0),
      by = {};
    app.db.invoices
      .filter((i) => i.paid)
      .forEach((i) => {
        by[clientOf(i.cl).n] = (by[clientOf(i.cl).n] || 0) + invoiceTotal(i);
      });
    const f = app.view.vf || 'All',
      L = app.db.invoices.filter((i) => f === 'All' || invoiceStatus(i) === f);
    return (
      head(
        'Invoices and revenue',
        'What was invoiced, what was paid and what is late.',
        (can('invoices', 2) ? button('New invoice', 'inew', '', 'pri', 'plus') : '') +
          button('Export', 'csvinv', '', '', 'file'),
      ) +
      `<div class="kpis sm"><div class="kpi"><span>Received this month</span><b>${money(m.V[5])}</b></div><div class="kpi"><span>Received this year</span><b>${money(yr)}</b></div><div class="kpi"><span>Waiting for payment</span><b>${money(O.reduce((a, i) => a + invoiceTotal(i), 0))}</b></div><div class="kpi"><span>Overdue</span><b class="${od.length ? 'late' : ''}">${money(od.reduce((a, i) => a + invoiceTotal(i), 0))}</b></div></div><div class="g21">${box(
        'Money received',
        columnChart(
          [
            {
              n: 'Received',
              v: m.V,
            },
          ],
          m.L,
          {
            f: (v) => money(v),
          },
        ),
      )}${box(
        'By client',
        donut(
          Object.entries(by)
            .map(([n, v]) => ({
              n,
              v,
            }))
            .sort((a, b) => b.v - a.v)
            .slice(0, 5),
          {
            f: (v) => money(v),
            u: 'received',
          },
        ),
      )}</div>${box(
        'All invoices',
        `<div class="bar"><div class="seg">${['All', 'Due', 'Overdue', 'Paid', 'Draft'].map((x) => `<button type="button" data-a="vf" data-v="${x}" aria-pressed="${f === x}">${x}</button>`).join('')}</div></div>` +
          table(
            ['Number', 'Client', 'Status', '>Amount', 'Issued', 'Due'],
            L.map((i) => ({
              p: 'invoices/' + i.id,
              c: [
                `<b>${i.no}</b>`,
                escapeHtml(clientOf(i.cl).n),
                statusTag(invoiceStatus(i)),
                money(invoiceTotal(i), 2),
                formatDate(i.at),
                formatDate(i.due + 'T12:00'),
              ],
            })),
          ),
      )}<div class="erp"><div><h2>Need purchasing, payroll, stock or a full ledger?</h2><p>These tools stay simple on purpose. A full ERP can be built around the way you work.</p></div>${button('Request a module', 'erp', '', 'pri')}</div>`
    );
  }
  const i = app.db.invoices.find((x) => x.id === id);
  if (!i) return missingView('This invoice was removed.', 'invoices');
  const ed = can('invoices', 2) && i.st === 'Draft';
  return (
    head(
      i.no,
      `${statusTag(invoiceStatus(i))} ${escapeHtml(clientOf(i.cl).n)}`,
      button('Printable copy', 'iprint', id, '', 'file') +
        (i.st === 'Draft' && can('invoices', 2) ? button('Issue invoice', 'ist', id + '|Sent', 'pri') : '') +
        (i.st === 'Sent' && can('invoices', 2) ? button('Mark as paid', 'ist', id + '|Paid', 'pri') : ''),
    ) +
    box(
      '',
      ed
        ? `<form data-form="inv" data-id="${id}"><div class="fg">${field('Client', 'cl', i.cl, {
            opts: app.db.clients.map((c) => [c.id, c.n]),
          })}${field('Due', 'due', i.due, {
            type: 'date',
          })}${field('Tax, percent', 'tax', i.tax, {
            type: 'number',
          })}</div>${items(i.items, 1)}<p class="tot">Total <b>${money(invoiceTotal(i), 2)}</b></p><button class="b pri" type="submit">Save draft</button></form>`
        : `<div class="doc"><p>Issued ${formatDate(i.at)}. Due ${formatDate(i.due + 'T12:00')}.${i.paid ? ' Paid ' + formatDate(i.paid) + '.' : ''}</p>${items(i.items)}<p class="tot">${+i.tax ? `Tax ${i.tax}%. ` : ''}Total <b>${money(invoiceTotal(i), 2)}</b></p></div>`,
    )
  );
};

actions.vf = (v) => {
  app.view.vf = v;
  render();
};

actions.csvinv = () =>
  downloadCsv(
    'invoices',
    ['Number', 'Client', 'Status', 'Amount', 'Issued', 'Due'],
    app.db.invoices.map((i) => [
      i.no,
      clientOf(i.cl).n,
      invoiceStatus(i),
      invoiceTotal(i).toFixed(2),
      isoDay(i.at),
      i.due,
    ]),
  );

actions.inew = (c) => {
  if (!need('invoices')) return;
  if (!app.db.clients.length) return toast('Add a client first', 'bad');
  const n = Math.max(1000, ...app.db.invoices.map((i) => +i.no.slice(4))) + 1,
    i = {
      id: newId('I'),
      no: 'INV-' + n,
      cl: c || app.db.clients[0].id,
      at: currentTime(),
      due: isoDay(currentTime() + 21 * DAY),
      items: [
        {
          t: 'Monthly care plan',
          q: 1,
          r: +clientOf(c).plan || 0,
        },
      ],
      tax: 0,
      st: 'Draft',
      paid: 0,
    };
  app.db.invoices.unshift(i);
  log('Created an invoice', i.no, 'invoices');
  save();
  go('invoices/' + i.id, 'push');
};

actions.ist = (v) => {
  if (!need('invoices')) return;
  const [d, s] = v.split('|'),
    i = app.db.invoices.find((x) => x.id === d);
  if (i.st === 'Draft') {
    readDocument();
    if (!invoiceTotal(i)) return toast('Add an amount before you issue it', 'bad');
    i.at = currentTime();
  }
  i.st = s;
  if (s === 'Paid') i.paid = currentTime();
  log(s === 'Paid' ? 'Marked as paid' : 'Issued an invoice', i.no, 'invoices');
  save();
  render();
  toast(i.no + (s === 'Paid' ? ' is paid' : ' is issued'));
};

actions.iprint = (id) => {
  const i = app.db.invoices.find((x) => x.id === id),
    c = clientOf(i.cl);
  printDoc(
    'Invoice ' + i.no,
    `<p>To ${escapeHtml(c.n)}, ${escapeHtml(c.who || '')}\nIssued ${formatDate(i.at)}. Due ${formatDate(i.due + 'T12:00')}.</p><table><tr><th>Item</th><th>Amount</th></tr>${i.items.map((x) => `<tr><td>${escapeHtml(x.t)}${x.q > 1 ? ', ' + x.q : ''}</td><td>${money(x.q * x.r, 2)}</td></tr>`).join('')}${
      +i.tax
        ? `<tr><td>Tax ${i.tax}%</td><td>${money(
            invoiceTotal(i) -
              invoiceTotal({
                ...i,
                tax: 0,
              }),
            2,
          )}</td></tr>`
        : ''
    }<tr><th>Total</th><th>${money(invoiceTotal(i), 2)}</th></tr></table>${i.smp ? '<p>Sample invoice. Not a real payment request.</p>' : ''}`,
  );
};

actions.erp = () =>
  modal(
    'Request a module',
    `<div class="cks">${['Purchasing and suppliers', 'Stock and warehouse', 'Payroll and attendance', 'Full accounting ledger', 'Expenses', 'Tax reports', 'Customer portal', 'Something else'].map((x, i) => `<label><input type="checkbox" data-f="m${i}" value="${x}">${x}</label>`).join('')}</div>${field(
      'What should it solve?',
      'why',
      '',
      {
        area: 3,
      },
    )}`,
    () => {
      const m = findAll('.cks input')
        .filter((x) => x.checked)
        .map((x) => x.value);
      if (!m.length) return (toast('Choose at least one', 'bad'), false);
      app.db.erp.unshift({
        at: currentTime(),
        m,
        why: modalValues().why,
        n: app.user.n,
      });
      log('Requested a module', m.join(', '), 'invoices');
      note('Module requested: ' + m.join(', '), 'invoices');
      save();
      toast('Saved. Your developer can see this request in the activity log.');
      return true;
    },
    'Save request',
  );
