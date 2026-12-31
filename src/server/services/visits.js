import timeZones from '@/content/time-zones.json';
import { get, list, put, remove, setting } from '../db/records';
import { transaction } from '../db';
import { HttpError } from '../http';
import { cleanLine, cleanNumber, cleanPath, cleanVisitId } from '../validate';

const DAY = 24 * 60 * 60 * 1000;
const MAX_PAGES = 60;
const MAX_ACTIONS = 80;
const FORMS = ['Contact form', 'Website popup', 'Book a meeting', 'Newsletter'];

/** The place is estimated from the time zone of the device. No address is looked up or stored. */
function placeOf(timeZone) {
  const place = timeZones[timeZone];
  if (!place) return ['Unknown place', '', null, null];
  const country = new Intl.DisplayNames(['en'], { type: 'region' }).of(place[0]);
  return [
    timeZone.split('/').pop().replace('Calcutta', 'Kolkata').replace(/_/g, ' ') + ' area',
    country,
    place[1],
    place[2],
  ];
}

const deviceOf = (agent) => (/iPad|Tablet/.test(agent) ? 'Tablet' : /Mobi/.test(agent) ? 'Phone' : 'Desktop');
const browserOf = (agent) =>
  /Edg/.test(agent)
    ? 'Edge'
    : /Firefox/.test(agent)
      ? 'Firefox'
      : /Chrome|CriOS/.test(agent)
        ? 'Chrome'
        : 'Safari';

function sourceOf(referrer, host) {
  try {
    const from = new URL(referrer).host;
    if (!from || from === host) return 'Direct';
    if (/google\./.test(from)) return 'Google search';
    if (/linkedin\.|lnkd\.in/.test(from)) return 'LinkedIn';
    if (/mail\.|outlook\./.test(from)) return 'Email';
    return 'Referral';
  } catch {
    return 'Direct';
  }
}

export function recordVisit(input, request) {
  const id = cleanVisitId(input.id);
  const page = input.page || {};
  const number = Number(page.number);
  if (!id || !Number.isInteger(number) || number < 1 || number > MAX_PAGES) {
    throw new HttpError(400, 'The visit could not be saved.');
  }
  const mayRecord = setting('priv').rec;
  const actions = Array.isArray(page.actions) && mayRecord ? page.actions.slice(-MAX_ACTIONS) : [];

  transaction(() => {
    const now = Date.now();
    const agent = request.headers.get('user-agent') || '';
    const visit = get('visits', id) || {
      id,
      at: now,
      c: placeOf(cleanLine(input.timeZone, 60)),
      src: sourceOf(input.referrer, request.headers.get('host')),
      dev: deviceOf(agent),
      br: browserOf(agent),
      pages: [],
    };
    const index = Math.min(number - 1, visit.pages.length);
    visit.pages[index] = {
      p: cleanPath(page.path),
      s: Math.round(cleanNumber(page.seconds, 0, 86400)),
      sc: Math.round(cleanNumber(page.scroll, 0, 100)),
      acts: actions.map((action) => ({
        t: cleanNumber(action.t, 0, 86400),
        x: cleanNumber(action.x, 0, 100),
        y: cleanNumber(action.y, 0, 100),
        l: cleanLine(action.l, 46),
      })),
    };
    visit.last = now;
    const name = cleanLine(input.name, 120);
    if (name) visit.who = name;
    put('visits', id, visit);
  });
  return { ok: true };
}

export function countForm(name, field) {
  if (!FORMS.includes(name)) return;
  const counts = get('forms', name) || { start: 0, sent: 0 };
  put('forms', name, { ...counts, [field]: (counts[field] || 0) + 1 });
}

/** Removes visits that are older than the period chosen in Settings, Privacy. */
export function removeOldVisits() {
  const limit = Date.now() - (Number(setting('priv').keep) || 90) * DAY;
  list('visits')
    .filter((visit) => visit.at < limit)
    .forEach((visit) => remove('visits', visit.id));
}
