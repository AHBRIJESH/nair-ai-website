/* What happens when a form is saved. */
import { api } from './api';
import { find } from './dom';
import { currentTime, formatDateTime } from './format';
import { need, role } from './permissions';
import { clientOf, pageName, userOf } from './records';
import { title } from './router';
import { render, shell } from './shell';
import { app } from './state';
import { log, refresh, save } from './store';
import { toast } from './ui';
import { saveArticleForm } from './views/journal';
import { readCustomPage } from './views/pages';

export const FORM = {
  lead(v, id) {
    const l = app.db.leads.find((x) => x.id === id);
    if (!need('crm')) return;
    Object.assign(l, v, {
      val: +v.val || 0,
    });
    log('Edited details', l.n, 'crm');
  },
  prop(v, id) {
    const p = app.db.props.find((x) => x.id === id);
    ['t', 'intro', 'steps'].forEach((k) => (p[k] = v[k]));
    log('Edited a proposal', p.t, 'proposals');
  },
  calc(v) {
    if (!need('tools')) return;
    Object.keys(v).forEach((k) => (v[k] = +v[k] || 0));
    if (v.b >= v.a) return toast('Minutes with AI must be lower than today', 'bad');
    app.db.settings.calc = v;
    log('Changed the calculator', 'Starting values', 'tools');
  },
  hours(v) {
    app.db.settings.hours = v;
    log('Changed meeting hours', v.from + ' to ' + v.to, 'bookings');
  },
  client(v, id) {
    const c = clientOf(id);
    Object.assign(c, v, {
      plan: +v.plan || 0,
    });
    log('Edited a client', c.n, 'clients');
  },
  project(v, id) {
    Object.assign(
      app.db.projects.find((x) => x.id === id),
      v,
    );
    log('Edited a project', title('projects/' + id), 'projects');
  },
  inv(v, id) {
    const i = app.db.invoices.find((x) => x.id === id);
    Object.assign(i, v);
    i.tax = +v.tax || 0;
    log('Edited an invoice', i.no, 'invoices');
  },
  xpage(v, id) {
    const p = readCustomPage(id);
    log('Edited a page', p.t, 'pages');
  },
  writer(v) {
    const w = app.db.settings.writer;
    Object.assign(w, v, {
      on: !!v.on,
    });
    log('Changed the daily writer', w.on ? 'On' : 'Off', 'journal');
  },
  psched(v, id) {
    if (!need('journal', 3)) return;
    saveArticleForm();
    const p = app.db.posts.find((x) => x.id === id),
      t = +new Date(v.at);
    if (!t) return toast('Choose a date and time', 'bad');
    if (!p.fixed && !p.body.trim()) return toast('Write the article first', 'bad');
    p.at = t;
    p.st = 'scheduled';
    p.on = true;
    log('Scheduled an article', p.t, 'journal', formatDateTime(t));
    save();
    render();
    return toast(t > currentTime() ? 'It goes out ' + formatDateTime(t) : 'It is live now');
  },
  post(v, id, q) {
    const p = app.db.posts.find((x) => x.id === id);
    Object.assign(p, v);
    if (!q) log('Edited an article', p.t, 'journal');
  },
  event(v, id) {
    const e = app.db.events.find((x) => x.id === id);
    Object.assign(e, v, {
      at: +new Date(v.at) || e.at,
      min: +v.min || 30,
      seats: +v.seats || 10,
    });
    log('Edited an event', e.t, 'events');
  },
  mail(v, id) {
    const m = app.db.mails.find((x) => x.id === id);
    Object.assign(m, v);
    log('Edited an email template', m.n, 'news');
  },
  feat(v) {
    if (!need('site')) return;
    Object.assign(app.db.settings.feat, v);
    log('Changed site features', 'Website', 'site');
  },
  seo(v, p) {
    if (!need('seo')) return;
    app.db.seo[p] = v;
    log('Changed search settings', pageName(p), 'seo');
  },
  user(v, id) {
    if (!need('users')) return;
    const u = userOf(id),
      r = u.role;
    Object.assign(u, v);
    if (v.role && v.role !== r) u.p = {};
    log(v.role && v.role !== r ? 'Changed role' : 'Edited a user', u.n, 'users', role(u).n);
  },
  links(v) {
    if (!need('settings')) return;
    app.db.settings.links = v;
    log('Changed contact links', 'Website', 'settings');
  },
  mailc(v) {
    if (!need('settings')) return;
    const m = app.db.settings.mail,
      P = {
        Gmail: ['smtp.gmail.com', '587'],
        Outlook: ['smtp.office365.com', '587'],
        'Zoho Mail': ['smtp.zoho.com', '587'],
      }[v.pre];
    if (P && v.pre !== m.pre) [v.host, v.port] = P;
    toast('Connecting to the mail server');
    const { pw, ...rest } = v;
    api('/api/admin/mail', {
      method: 'POST',
      json: {
        ...rest,
        password: pw,
      },
    })
      .then(async (r) => {
        await refresh();
        render();
        toast(r.ok ? 'It works. A test message is in your mailbox.' : r.error, r.ok ? '' : 'bad');
      })
      .catch((error) => toast(error.message, 'bad'));
  },
  pass(v) {
    const f = find('[data-form=pass]');
    api('/api/auth/password', {
      method: 'POST',
      json: v,
    })
      .then(() => {
        f.reset();
        toast('Your password is changed. Other devices were signed out.');
      })
      .catch((error) => toast(error.message, 'bad'));
  },
  priv(v) {
    app.db.settings.priv = {
      rec: !!v.rec,
      keep: v.keep,
      popup: !!v.popup,
    };
    log('Changed privacy settings', 'Website', 'settings');
  },
  sec(v) {
    app.db.settings.sec = {
      ...v,
      two: !!v.two,
    };
    log('Changed security settings', 'Sign-in', 'settings');
  },
  me(v) {
    Object.assign(app.user, v);
    log('Edited their profile', app.user.n, 'users');
    setTimeout(shell);
  },
};
