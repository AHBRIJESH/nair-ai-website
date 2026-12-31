/* Clicks, typing and keys. Buttons name their action in data-a. */
import { AREA_NAMES, LEVELS } from '@/lib/permissions';
import { find, findAll } from './dom';
import { currentTime, money } from './format';
import { FORM } from './forms';
import { need } from './permissions';
import { invoiceTotal, userOf } from './records';
import { actions } from './registry';
import { go } from './router';
import { render } from './shell';
import { lightRays, login, setSignIn, submitSignIn } from './sign-in';
import { app } from './state';
import { log, save } from './store';
import { closeModal, toast } from './ui';
import { currentTalk, talk } from './views/assistant';
import { endTour, isTouring } from './views/help';
import { saveArticleForm } from './views/journal';
import { currentDocument } from './views/sales';

let last = currentTime();
export const lastActivity = () => last;
let pressed = false;
let typed = false;
export const hasTyped = () => typed;

export const forgetTyping = () => {
  typed = false;
};

export const isPressing = () => pressed;

export const onPress = () => {
  pressed = true;
};

export const onRelease = () => {
  setTimeout(() => {
    pressed = false;
  }, 50);
};

export function onClick(e) {
  last = currentTime();
  const g = e.target.closest('[data-lg]');
  if (g) {
    const v = g.dataset.lg;
    if (v === 'eye') {
      const i = find('#lgp'),
        o = i.type === 'password';
      i.type = o ? 'text' : 'password';
      g.textContent = o ? 'Hide' : 'Show';
      g.setAttribute('aria-pressed', o);
      i.focus();
      return;
    }
    if (v === 'paste') {
      const i = find('#lgc'),
        no = () => {
          i.focus();
          toast('Press and hold the box, then choose Paste');
        };
      if (!navigator.clipboard || !navigator.clipboard.readText) return no();
      navigator.clipboard
        .readText()
        .then((t) => {
          const c = t.replace(/\D/g, '').slice(0, 6);
          if (!c) return toast('There is no code to paste', 'bad');
          i.value = c;
          i.dispatchEvent(
            new Event('input', {
              bubbles: true,
            }),
          );
        })
        .catch(no);
      return;
    }
    setSignIn({
      s: v === 'forgot' ? 'forgot' : 'in',
      er: '',
    });
    login();
    return;
  }
  const t = e.target.closest('[data-a]');
  if (!e.target.closest('.usr') && find('.um') && !find('.um').hidden) find('.um').hidden = true;
  if (!t || !app.root.contains(t)) return;
  if (t.tagName === 'A' && (e.metaKey || e.ctrlKey)) return;
  const a = t.dataset.a;
  if (!actions[a]) return;
  if (t.tagName === 'A') e.preventDefault();
  if (a === 'go' && e.target.closest('button,a,input') && e.target.closest('button,a,input') !== t) return;
  const v = t.dataset.v;
  if (a === 'go' && v && (v.includes('/') || t.closest('main')) && !t.closest('.tabs')) go(v, 'push');
  else actions[a](v, t);
}

export function onSubmit(e) {
  e.preventDefault();
  const f = e.target,
    v = Object.fromEntries(
      [...f.querySelectorAll('[data-f]')].map((x) => [
        x.dataset.f,
        x.type === 'checkbox' ? x.checked : x.value,
      ]),
    );
  if (f.dataset.login) return submitSignIn(f.dataset.login, v);
  const k = f.dataset.form;
  if (k && FORM[k]) {
    const pre = JSON.stringify(app.db);
    const r = FORM[k](v, f.dataset.id);
    if (JSON.stringify(app.db) !== pre && k !== 'psched') {
      save();
      render();
      toast('Saved');
    }
  }
}

export function onInput(e) {
  const t = e.target;
  if (t.closest('main') && !t.dataset.q) typed = true;
  if (t.closest('.dfm')) {
    lightRays();
    if (t.id === 'lgc' && t.value.length === 6)
      setTimeout(() => {
        const f = find('.dfm');
        f && find('#lgc') && find('#lgc').value.length === 6 && f.requestSubmit();
      }, 320);
    return;
  }
  if (t.matches('.hin')) {
    app.view.hd = t.value;
    if (currentTime() - (app.view.ht || 0) > 1500) {
      app.view.ht = currentTime();
      const k = currentTalk();
      k && k.h === 'on' && talk(k.id, 'typing');
    }
  }
  if (t.dataset.q) {
    app.view[t.dataset.q] = t.value;
    app.view.sn = 25;
    clearTimeout(app.view.qt);
    app.view.qt = setTimeout(render, 140);
  }
  if (t.dataset.it) {
    const [i, k] = t.dataset.it.split('.'),
      o = currentDocument();
    o.items[i][k] = k === 't' ? t.value : +t.value || 0;
    const r = t.closest('tr').querySelector('.itt');
    r.textContent = money(o.items[i].q * o.items[i].r);
    const b = find('.tot b');
    if (b) b.textContent = money(invoiceTotal(o));
  }
}

export function onChange(e) {
  const t = e.target;
  if (t.dataset.dk) {
    if (t.dataset.dk === 'k') {
      app.view.dk = t.value;
      app.view.dp = '';
    } else app.view.dp = t.value;
    return render();
  }
  if (t.dataset.sel) {
    app.view[t.dataset.sel] = t.value;
    render();
  }
  if (t.dataset.task != null) {
    const p = app.db.projects.find((x) => x.id === app.route[1]);
    p.tasks[+t.dataset.task].ok = t.checked ? 1 : 0;
    log(t.checked ? 'Finished a task' : 'Reopened a task', p.tasks[+t.dataset.task].t, 'projects');
    save();
    render();
  }
  if (t.dataset.f === 'cat' && app.route[0] === 'journal') {
    saveArticleForm();
    app.db.posts.find((x) => x.id === app.route[1]).cat = t.value;
    save();
    toast('Category saved');
  }
  if (t.dataset.pm) {
    const [m, l] = t.dataset.pm.split('|');
    if (app.route[1] === 'roles') {
      if (!need('users', 3)) return;
      const r = app.db.roles.find((x) => x.id === app.view.rl) || app.db.roles[1];
      r.p[m] = +l;
      log('Changed a role', r.n, 'users', AREA_NAMES[m] + ': ' + LEVELS[l]);
    } else {
      if (!need('users', 2)) return;
      const u = userOf(app.route[1]);
      u.p = {
        ...(u.p || {}),
        [m]: +l,
      };
      log('Changed permissions', u.n, 'users', AREA_NAMES[m] + ': ' + LEVELS[l]);
    }
    save();
    toast('Permission saved');
  }
}

export function onKey(e) {
  last = currentTime();
  if (e.target.id === 'lgp' && e.getModifierState) {
    find('.cps').hidden = !e.getModifierState('CapsLock');
  }
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.target.matches('.hin')) {
    e.preventDefault();
    return actions.hsend();
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && app.user) {
    e.preventDefault();
    actions.pal();
  }
  if (e.key === 'Escape') {
    if (isTouring()) endTour();
    else closeModal();
  }
  if (e.key === 'Enter' && e.target.matches('tr.cl,li.cl')) {
    go(e.target.dataset.v, 'push');
  }
  if (
    e.key === 'Enter' &&
    e.target.tagName === 'INPUT' &&
    e.target.closest('.mb') &&
    !e.target.classList.contains('pal')
  ) {
    e.preventDefault();
    actions.mok();
  }
  if (e.key === 'Tab' && find('.mod') && !find('.mod').hidden) {
    const f = findAll('.mbx button,.mbx input,.mbx select,.mbx textarea,.mbx a').filter((x) => x.offsetWidth);
    if (f.length) {
      if (e.shiftKey && document.activeElement === f[0]) {
        f[f.length - 1].focus();
        e.preventDefault();
      } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
        f[0].focus();
        e.preventDefault();
      }
    }
  }
}
