import storage from './storage';

const NEW_VISIT_AFTER = 30 * 60 * 1000;
const SEND_EVERY = 5000;
const MAX_ACTIONS = 80;

const randomCode = () => {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return (
    'S-' +
    Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
};

/** The id of the current visit. A new one starts after thirty quiet minutes. */
export function visitId() {
  const now = Date.now();
  let visit = storage.get('visit', null);
  if (!visit || !visit.id || now - visit.last > NEW_VISIT_AFTER) visit = { id: randomCode(), pages: 0 };
  visit.last = now;
  storage.set('visit', visit);
  return visit.id;
}

export const clearVisit = () => storage.set('visit', null);

function nextPageNumber() {
  visitId();
  const visit = storage.get('visit', {});
  visit.pages = (visit.pages || 0) + 1;
  storage.set('visit', visit);
  return visit.pages;
}

/**
 * Records time, scroll depth and, if the visitor agreed to it, clicks on this page.
 * Words typed into a form are never read.
 */
export function startVisitRecorder(consent) {
  if (!consent.an && !consent.rec) return { stop() {} };

  const id = visitId();
  const page = { number: nextPageNumber(), path: location.pathname, seconds: 0, scroll: 0, actions: [] };
  let sentAt = 0;

  const send = (leaving) => {
    sentAt = Date.now();
    visitId();
    const known = storage.get('visitor', null);
    const body = JSON.stringify({
      id,
      page,
      name: known ? known.name : '',
      referrer: document.referrer,
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    });
    if (leaving && navigator.sendBeacon) {
      navigator.sendBeacon('/api/visits', new Blob([body], { type: 'application/json' }));
      return;
    }
    fetch('/api/visits', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body }).catch(
      () => {},
    );
  };

  const everySecond = () => {
    if (document.hidden) return;
    page.seconds += 1;
    const doc = document.scrollingElement;
    page.scroll = Math.max(
      page.scroll,
      Math.min(100, Math.round(((doc.scrollTop + innerHeight) / doc.scrollHeight) * 100)),
    );
    if (Date.now() - sentAt >= SEND_EVERY) send();
  };

  const onClick = (event) => {
    const target = event.target.closest && event.target.closest('a,button,summary,select,input,textarea');
    if (!target) return;
    const isField = /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName);
    page.actions.push({
      t: page.seconds,
      x: Math.round((event.clientX / innerWidth) * 100),
      y: Math.round((event.clientY / innerHeight) * 100),
      l: isField
        ? 'Used a form field (masked)'
        : (target.getAttribute('aria-label') || target.textContent || 'Button').trim().slice(0, 46),
    });
    if (page.actions.length > MAX_ACTIONS) page.actions.shift();
  };

  const startedForms = new Set();
  const onFocus = (event) => {
    const form = event.target.closest && event.target.closest('form');
    const name = form && formName(form);
    if (!name || startedForms.has(name)) return;
    startedForms.add(name);
    fetch('/api/forms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    }).catch(() => {});
  };

  const onLeave = () => send(true);
  const timer = setInterval(everySecond, 1000);
  if (consent.rec) document.addEventListener('click', onClick, true);
  if (consent.an) document.addEventListener('focusin', onFocus);
  addEventListener('pagehide', onLeave);
  send();

  return {
    stop() {
      clearInterval(timer);
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('focusin', onFocus);
      removeEventListener('pagehide', onLeave);
    },
  };
}

function formName(form) {
  if (form.querySelector('[name=ask]')) return '';
  if (form.closest('.scrim')) return 'Website popup';
  if (form.querySelector('[name=kind]')) return 'Book a meeting';
  if (form.closest('[data-form=newsletter]')) return 'Newsletter';
  return location.pathname === '/contact' ? 'Contact form' : '';
}
