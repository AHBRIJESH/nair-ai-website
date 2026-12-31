import { api } from '../api';
import { moveToBin } from '../bin';
import { find, findAll } from '../dom';
import {
  currentTime,
  escapeHtml,
  formatDate,
  formatDateTime,
  inputDateTime,
  newId,
  timeAgo,
} from '../format';
import { FORM } from '../forms';
import { icon } from '../icons';
import { can, need, pictureOf } from '../permissions';
import { articleStatus } from '../records';
import { actions, views } from '../registry';
import { encodePath, go } from '../router';
import { render } from '../shell';
import { app } from '../state';
import { log, note, refresh, save } from '../store';
import { ask, box, button, field, head, statusTag, table, tag, toast, toggle } from '../ui';
import { media } from './media';
import { missingView } from './visits';

const CATEGORIES = ['AI Strategy', 'AI Automation', 'AI Agents', 'Responsible AI', 'AI Training'];
export const countWords = (t) => (t || '').split(/\s+/).filter(Boolean).length;

views.journal = (id) => {
  if (id) return articleView(id);
  const f = app.view.jf || 'All',
    ed = can('journal', 2),
    L = [...app.db.posts].sort((a, b) => b.at - a.at).filter((p) => f === 'All' || articleStatus(p) === f),
    w = app.db.settings.writer,
    rv = app.db.posts.filter((p) => p.st === 'review' && p.on);
  return (
    head(
      'Journal',
      'Only approved articles appear on the website.',
      ed
        ? button('Write an article', 'jnew', '', 'pri', 'plus') +
            button('Write today’s draft', 'jdaily', '', '', 'pen')
        : '',
    ) +
    (rv.length
      ? `<div class="call"><div><b>${rv.length} article${rv.length > 1 ? 's are' : ' is'} waiting for you to read</b><p>${escapeHtml(rv[0].t)}</p></div>${button('Read and approve', 'push', 'journal/' + rv[0].id, 'pri')}</div>`
      : '') +
    box(
      'Articles',
      `<div class="bar"><div class="seg">${['All', 'Needs review', 'Scheduled', 'Published', 'Draft', 'Off'].map((x) => `<button type="button" data-a="jf" data-v="${x}" aria-pressed="${f === x}">${x}</button>`).join('')}</div></div>` +
        table(
          ['', 'Article', 'Status', 'Date', 'Written by', 'On the website'],
          L.map((p) => ({
            p: 'journal/' + p.id,
            c: [
              `<img class="th" src="${escapeHtml(pictureOf(p.img))}" alt="">`,
              `<b>${escapeHtml(p.t)}</b><small>${escapeHtml(p.cat)}</small>`,
              statusTag(articleStatus(p)),
              p.st === 'scheduled' ? formatDateTime(p.at) : formatDate(p.at),
              escapeHtml(p.by),
              can('journal', 3)
                ? toggle(p.on && p.st !== 'review' && p.st !== 'draft', 'jon', p.id, 'Show ' + p.t)
                : p.on
                  ? 'Yes'
                  : 'No',
            ],
          })),
        ),
    ) +
    commentsBox() +
    box(
      'Daily writer',
      `<form data-form="writer" class="fg">${field('Write a draft every day', 'on', w.on ? '1' : '', {
        opts: [
          ['1', 'On'],
          ['', 'Off'],
        ],
      })}${field('Ready at', 'time', w.time, {
        type: 'time',
      })}${field('Topics', 'topics', w.topics)}${field('Style', 'tone', w.tone, {
        opts: ['Plain and friendly', 'Formal', 'Short and direct'],
      })}${ed ? '<button class="b pri" type="submit">Save</button>' : ''}</form><p class="mut">Each draft waits as “Needs review”. The drafts come from a small prepared set until a writing service is connected on the server.</p>`,
    )
  );
};

const commentsBox = () => {
  const L = app.db.comments,
    ap = can('journal', 3);
  return box(
    'Comments',
    table(
      ['Person', 'Comment', 'Article', 'When', ''],
      L.map((c) => ({
        c: [
          `<b>${escapeHtml(c.n)}</b>`,
          escapeHtml(c.t),
          escapeHtml(
            (
              app.db.posts.find((p) => p.fixed && 'article-' + p.fixed === c.post) || {
                t: c.post,
              }
            ).t,
          ),
          timeAgo(c.at),
          (c.ok ? tag('On the website', 'good') : tag('Waiting', 'warn')) +
            (ap
              ? button(c.ok ? 'Hide' : 'Approve', 'cok', c.id, 'sm' + (c.ok ? '' : ' pri')) +
                button('Delete', 'cdel', c.id, 'sm')
              : ''),
        ],
      })),
      'No comments yet. A comment appears on the website after you approve it.',
    ),
  );
};

actions.cok = (id) => {
  if (!need('journal', 3)) return;
  const c = app.db.comments.find((x) => x.id === id);
  c.ok = !c.ok;
  log(c.ok ? 'Approved a comment' : 'Hid a comment', c.n, 'journal');
  save();
  render();
};

actions.cdel = (id) => {
  if (!need('journal', 3)) return;
  const i = app.db.comments.findIndex((x) => x.id === id);
  moveToBin('comments', i, 'Comment from ' + app.db.comments[i].n);
  render();
};

actions.jf = (v) => {
  app.view.jf = v;
  render();
};

actions.jnew = () => {
  if (!need('journal')) return;
  const p = {
    id: newId('A'),
    t: 'New article',
    cat: CATEGORIES[0],
    sum: '',
    body: '',
    img: 'art-guide',
    at: currentTime(),
    by: app.user.n,
    st: 'draft',
    on: true,
  };
  app.db.posts.unshift(p);
  log('Started an article', p.t, 'journal');
  save();
  go('journal/' + p.id, 'push');
};

actions.jdaily = async () => {
  if (!need('journal')) return;
  toast('Writing a draft');
  try {
    const { id } = await api('/api/admin/drafts', {
      method: 'POST',
    });
    await refresh();
    go('journal/' + id, 'push');
  } catch (error) {
    toast(error.message, 'bad');
  }
};

actions.jon = (id) => {
  if (!need('journal', 3)) return;
  const p = app.db.posts.find((x) => x.id === id);
  if (p.st === 'review' || p.st === 'draft') {
    p.st = 'published';
    p.on = true;
    p.at = currentTime();
  } else p.on = !p.on;
  log(p.on ? 'Showed an article' : 'Hid an article', p.t, 'journal');
  save();
  render();
  toast(p.on ? 'The article is on the website' : 'The article is hidden');
};

const articleHtml = (t) => {
  const o = [];
  for (const b of (t || '').split(/\n\s*\n/)) {
    const s = b.trim();
    if (!s) continue;
    if (s.startsWith('## ')) o.push(`<h2>${escapeHtml(s.slice(3))}</h2>`);
    else if (/^- /.test(s))
      o.push(
        '<ul>' +
          s
            .split('\n')
            .map((x) => `<li>${escapeHtml(x.replace(/^- /, ''))}</li>`)
            .join('') +
          '</ul>',
      );
    else if (s.startsWith('> ')) o.push(`<blockquote>${escapeHtml(s.slice(2))}</blockquote>`);
    else o.push(`<p>${escapeHtml(s).replace(/\n/g, '<br>')}</p>`);
  }
  return o.join('');
};

const articleChecks = (p) => [
  [p.t.length >= 20 && p.t.length <= 70, 'Title has 20 to 70 letters', p.t.length],
  [p.sum.length >= 30, 'Summary has at least 30 letters', p.sum.length],
  [countWords(p.body) >= 120, 'At least 120 words', countWords(p.body)],
  [/^## /m.test(p.body), 'Has at least one subheading'],
  [!!p.img, 'Has a cover picture'],
];

function articleView(id) {
  const p = app.db.posts.find((x) => x.id === id);
  if (!p) return missingView('This article was removed.', 'journal');
  const ed = can('journal', 2),
    ap = can('journal', 3),
    s = articleStatus(p),
    C = articleChecks(p);
  if (p.fixed)
    return (
      head(
        escapeHtml(p.t),
        statusTag(s) + ' ' + escapeHtml(p.cat),
        button(
          'Edit words and pictures',
          'push',
          'pages/' + encodePath('/journal/article-' + p.fixed),
          'pri',
        ) + (ap ? button(p.on ? 'Turn off' : 'Turn on', 'jon', id) : ''),
      ) +
      `<div class="g21">${box('', `<img class="cov" src="${escapeHtml(pictureOf(p.img))}" alt=""><p class="lead">${escapeHtml(p.sum)}</p>`)}${box(
        'Show it at a set time',
        `<form data-form="psched" data-id="${id}">${field('Date and time', 'at', inputDateTime(p.at), {
          type: 'datetime-local',
        })}${ap ? '<button class="b pri" type="submit">Schedule</button>' : ''}</form><p class="mut">Until then the article is hidden from the Journal.</p>`,
      )}</div>`
    );
  return (
    head(
      escapeHtml(p.t),
      `${statusTag(s)} ${p.st === 'scheduled' ? 'Goes out ' + formatDateTime(p.at) + '. ' : ''}By ${escapeHtml(p.by)}`,
      (s === 'Published'
        ? `<a class="b" href="/journal/post/${p.id}" target="_blank" rel="noopener">${icon('ext', 18)}View</a>`
        : '') +
        (ed && p.st === 'draft' ? button('Send for review', 'pact', id + '|review', 'pri') : '') +
        (ap && p.st !== 'published' ? button('Approve and publish', 'pact', id + '|published', 'pri') : '') +
        (ap && s === 'Published'
          ? button('Turn off', 'jon', id)
          : s === 'Off' && ap
            ? button('Turn on', 'jon', id, 'pri')
            : '') +
        (ed ? button('Delete', 'pdel', id) : ''),
    ) +
    `<div class="g21">${box(
      '',
      `<form data-form="post" data-id="${id}">${field('Title', 't', p.t)}${field('Summary', 'sum', p.sum, {
        area: 2,
      })}<div class="tb">${[
        ['## ', 'Heading'],
        ['- ', 'List'],
        ['> ', 'Quote'],
      ]
        .map((x) => `<button type="button" class="b sm" data-a="mdi" data-v="${x[0]}">${x[1]}</button>`)
        .join('')}<span class="mut">Leave an empty line between paragraphs</span></div>${field(
        'Article',
        'body',
        p.body,
        {
          area: 18,
        },
      )}${ed ? '<button class="b pri" type="submit">Save article</button>' : ''}</form>`,
    )}<div>${box(
      'Date and cover',
      `<form data-form="psched" data-id="${id}">${field(
        'Goes out at',
        'at',
        inputDateTime(Math.max(p.at, p.st === 'scheduled' ? 0 : currentTime())),
        {
          type: 'datetime-local',
        },
      )}${ap ? '<button class="b" type="submit">Schedule</button>' : ''}</form>${field(
        'Category',
        'cat',
        p.cat,
        {
          opts: CATEGORIES,
          w: 'pcat',
        },
      )}<div class="eim"><img src="${escapeHtml(pictureOf(p.img))}" alt="">${ed ? button('Change cover', 'pimg', id, 'sm') : ''}</div>`,
    )}${box('Before you publish', `<ul class="chk">${C.map((c) => `<li class="${c[0] ? '' : 'no'}">${icon(c[0] ? 'ok' : 'x', 16)}${c[1]}${c[2] != null ? ` <small>now ${c[2]}</small>` : ''}</li>`).join('')}</ul>`)}${box('How it reads', `<div class="xpv art"><h1>${escapeHtml(p.t)}</h1><p class="lead">${escapeHtml(p.sum)}</p>${articleHtml(p.body)}</div>`)}</div></div>`
  );
}

actions.mdi = (v) => {
  const t = find('[data-f=body]'),
    i = t.selectionStart,
    b = t.value.slice(0, i),
    n = b && !/\n\n$/.test(b) ? '\n\n' : '';
  t.setRangeText(n + v, i, t.selectionEnd, 'end');
  t.focus();
};

export const saveArticleForm = () => {
  const f = find('[data-form=post]');
  if (f)
    FORM.post(Object.fromEntries(findAll('[data-f]', f).map((e) => [e.dataset.f, e.value])), f.dataset.id, 1);
};

actions.pact = (v) => {
  const [i, s] = v.split('|');
  if (!need('journal', s === 'published' ? 3 : 2)) return;
  saveArticleForm();
  const p = app.db.posts.find((x) => x.id === i);
  if (s === 'published' && !p.body.trim()) return toast('Write the article first', 'bad');
  p.st = s;
  p.on = true;
  if (s === 'published') {
    p.at = currentTime();
    p.ok = app.user.n;
  }
  if (s === 'review') note('Article waiting for approval: ' + p.t, 'journal/' + i);
  log(s === 'published' ? 'Approved and published' : 'Sent for review', p.t, 'journal');
  save();
  render();
  toast(s === 'published' ? 'Published in the Journal' : 'Sent for review');
};

actions.pimg = (id) =>
  media((s, m) => {
    saveArticleForm();
    app.db.posts.find((x) => x.id === id).img = m || s;
    save();
    render();
  });

actions.pdel = (id) =>
  ask(
    'Delete this article?',
    'It moves to the bin in Settings, where you can restore it.',
    () => {
      const i = app.db.posts.findIndex((x) => x.id === id);
      moveToBin('posts', i, app.db.posts[i].t);
      go('journal');
    },
    'Delete',
  );
