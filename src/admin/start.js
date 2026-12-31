/* Starts and stops the panel. */
import { hover } from './charts';
import { chime } from './chime';
import { find, setRoot } from './dom';
import {
  hasTyped,
  isPressing,
  lastActivity,
  onChange,
  onClick,
  onInput,
  onKey,
  onPress,
  onRelease,
  onSubmit,
} from './events';
import { go, path } from './router';
import { badge, render, shell } from './shell';
import { login, onResize, setBrand, setSignIn, showSignIn } from './sign-in';
import { app } from './state';
import { connect, disconnect, reload } from './store';
import { toast } from './ui';
import { talkTick } from './views/assistant';
import { isTouring } from './views/help';
import './views/assistant';
import './views/business';
import './views/dashboard';
import './views/events';
import './views/features';
import './views/find';
import './views/help';
import './views/journal';
import './views/log';
import './views/media';
import './views/newsletter';
import './views/pages';
import './views/people';
import './views/profile';
import './views/sales';
import './views/search';
import './views/settings';
import './views/storage';
import './views/visits';

const isBusy = () => {
  const f = document.activeElement;
  return (
    isTouring() ||
    isPressing() ||
    document.hidden ||
    !find('.mod') ||
    !find('.mod').hidden ||
    (f && /INPUT|TEXTAREA|SELECT/.test(f.tagName))
  );
};

const REFRESHED = {
  crm: ['leads'],
  nair: ['talks', 'miss'],
  news: ['subs', 'out', 'camps'],
  bookings: ['books'],
  consent: ['consents'],
  tools: ['tools'],
  journal: ['comments', 'posts'],
  events: ['events'],
};

/** Called by the store after new records arrived from the server. */
function onNews({ names: changed, waiting, notes }) {
  if (!app.user) return;
  badge();
  if (waiting) chime();
  if (notes[0]) toast(notes[0].t);
  if (app.route[0] === 'nair') talkTick();
  if (isBusy()) return;
  const area = app.route[0],
    isVisit = changed.has('visits') && (area === 'home' || (area === 'sessions' && !app.route[1])),
    isList =
      !app.route[2] &&
      (REFRESHED[area] || []).some((n) => changed.has(n)) &&
      !(area === 'nair' && (!app.route[1] || app.route[1] === 'talks')) &&
      (!app.route[1] || ['news', 'nair', 'consent'].includes(area) || !hasTyped());
  if (isVisit || isList || (area === 'home' && changed.size)) render();
}

function onHash() {
  if (!app.user) return;
  if (!go.k) {
    const p = path();
    if (!app.trail.includes(p) && app.route.join('/') !== p) app.trail = [];
  }
  go.k = 0;
  app.route = path().split('/');
  render();
}

/** Starts the panel inside the given element. Returns a function that stops it. */
export async function startAdmin(element, { link = '', brand } = {}) {
  setRoot(element);
  setBrand(brand);
  element.addEventListener('pointerdown', onPress);
  addEventListener('pointerup', onRelease);
  addEventListener('pointercancel', onRelease);
  element.addEventListener('click', onClick);
  element.addEventListener('submit', onSubmit);
  element.addEventListener('input', onInput);
  element.addEventListener('change', onChange);
  element.addEventListener('keydown', onKey);
  element.addEventListener('mousemove', hover);
  addEventListener('hashchange', onHash);
  addEventListener('resize', onResize);
  connect({
    onNews,
    onSignedOut: () => showSignIn('You were signed out after a quiet time.'),
    lastActivity,
  });
  const stop = () => {
    disconnect();
    removeEventListener('hashchange', onHash);
    removeEventListener('pointerup', onRelease);
    removeEventListener('pointercancel', onRelease);
    removeEventListener('resize', onResize);
  };
  if (link) {
    setSignIn({
      s: 'fresh',
      link,
    });
    login();
    return stop;
  }
  try {
    await reload();
    app.route = path().split('/');
    shell();
  } catch (error) {
    login();
  }
  return stop;
}
