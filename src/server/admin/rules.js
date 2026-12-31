import { get, list } from '../db/records';
import { HttpError } from '../http';
import { MAPS } from '../db/schema';
import { cleanLine, isEmail } from '../validate';

const VIEW = 1;
const EDIT = 2;
const APPROVE = 3;

const refuse = (message = 'Your role does not allow this. Ask an administrator.') => {
  throw new HttpError(403, message);
};

const switchedOn = (before, after) => !!before?.on !== !!after?.on;

/** What each collection allows. A rule gets the record before and after the change and may adjust it. */
const RULES = {
  leads: ({ access }) => access.need('crm', EDIT),
  clients: ({ access }) => access.need('clients', EDIT),
  projects: ({ access }) => access.need('projects', EDIT),
  invoices: ({ access }) => access.need('invoices', EDIT),
  props({ before, after, access }) {
    access.need('proposals', EDIT);
    const decided = (record) => ['Approved', 'Sent'].includes(record?.st);
    if (decided(after) && after.st !== before?.st) access.need('proposals', APPROVE);
  },
  books: ({ access }) => access.need('bookings', EDIT),
  posts({ before, after, access }) {
    access.need('journal', EDIT);
    const visible = (record) => !!record && record.on && ['published', 'scheduled'].includes(record.st);
    if (visible(before) !== visible(after) || (visible(after) && before.at !== after.at))
      access.need('journal', APPROVE);
  },
  comments({ before, access }) {
    if (!before) refuse('Comments come from the website.');
    access.need('journal', APPROVE);
  },
  events({ before, after, access }) {
    access.need('events', EDIT);
    if (after && switchedOn(before, after) && (before || after.on)) access.need('events', APPROVE);
    if (after) after.reg = before ? before.reg : [];
  },
  media: ({ access }) => access.need('media', EDIT),
  subs({ after, access }) {
    access.need('news', EDIT);
    if (after && !isEmail(after.em)) throw new HttpError(400, 'Please enter a valid email');
  },
  mails: ({ access }) => access.need('news', EDIT),
  camps({ before, after, access }) {
    access.need('news', APPROVE);
    if (!before && after) after.st = 'Scheduled';
  },
  qa: ({ access }) => access.need('nair', EDIT),
  miss: ({ access }) => access.need('nair', EDIT),
  talks({ before, after, access }) {
    if (!before || !after) refuse();
    access.need('nair', EDIT);
    // Messages are written by the live chat routes. Here only the "handled" marks can change.
    Object.assign(after, { ...before, open: after.open, want: after.want });
  },
  xpages({ before, after, access }) {
    access.need('pages', EDIT);
    if (after && switchedOn(before, after) && (before || after.on)) access.need('pages', APPROVE);
  },
  hidden({ before, after, access }) {
    if (!before || !after) refuse();
    access.need('pages', APPROVE);
  },
  hist: ({ access }) => access.need('pages', APPROVE),
  people({ before, after, access }) {
    access.need('site', EDIT);
    if (before && after && switchedOn(before, after)) access.need('site', APPROVE);
  },
  logos({ before, after, access }) {
    access.need('site', EDIT);
    if (before && after && switchedOn(before, after)) access.need('site', APPROVE);
  },
  dreq({ before, after, access }) {
    if (!after || (before && before.done !== after.done)) refuse('Please use the button for this request.');
    access.need('consent', EDIT);
  },
  users: checkUser,
  roles({ before, after, access }) {
    access.need('users', APPROVE);
    if ((before || after).id === 'owner') refuse('The owner role cannot be changed.');
    if (!after && list('users').some((user) => user.role === before.id)) {
      throw new HttpError(409, 'Move its people to another role first');
    }
  },
};

const PROFILE_FIELDS = ['n', 'ti', 'img', 'toured', 'desk'];

function checkUser({ before, after, access }) {
  const me = access.user;
  if (!before) refuse('Please add people with the Add a user button.');
  const isOwner = before.role === 'owner';
  if (!after) {
    access.need('users', APPROVE);
    if (isOwner || before.id === me.id) refuse('This account cannot be deleted.');
    return;
  }
  const changed = [...new Set([...Object.keys(before), ...Object.keys(after)])].filter(
    (field) => JSON.stringify(before[field]) !== JSON.stringify(after[field]),
  );
  after.n = cleanLine(after.n, 120) || before.n;
  if (before.id === me.id && changed.every((field) => PROFILE_FIELDS.includes(field))) return;

  access.need('users', EDIT);
  if (isOwner && me.role !== 'owner') refuse('Only the owner can change this account.');
  if (before.role !== after.role) {
    if (isOwner || after.role === 'owner' || !get('roles', after.role))
      refuse('The owner role cannot be given to someone else here.');
    if (before.id === me.id) refuse('You cannot change your own role.');
  }
  if (changed.includes('p') && (isOwner || before.id === me.id))
    refuse('You cannot change your own permissions.');
  if (changed.includes('st')) {
    access.need('users', APPROVE);
    if (isOwner || before.id === me.id) refuse('This account cannot be suspended.');
  }
  if (changed.includes('em')) {
    if (!isEmail(after.em || '')) throw new HttpError(400, 'Please enter a valid email');
    const other = list('users').find(
      (user) => user.id !== before.id && user.em.toLowerCase() === after.em.toLowerCase(),
    );
    if (other) throw new HttpError(409, 'This email already has an account');
  }
  // Nobody can give more than they have themselves.
  if (me.role !== 'owner') {
    const given = {
      ...(changed.includes('p') ? after.p : {}),
      ...(before.role !== after.role ? get('roles', after.role).p : {}),
    };
    for (const [area, level] of Object.entries(given))
      if (level > access.level(area)) refuse('You cannot give a permission that you do not have.');
  }
}

const SETTING_AREAS = {
  brand: ['settings', EDIT],
  links: ['settings', EDIT],
  priv: ['settings', EDIT],
  sec: ['settings', EDIT],
  note: ['settings', EDIT],
  goals: ['settings', EDIT],
  want: ['settings', EDIT],
  novid: ['settings', EDIT],
  news: ['news', APPROVE],
  writer: ['journal', EDIT],
  calc: ['tools', EDIT],
  hours: ['bookings', EDIT],
};
const FEATURE_SWITCHES = ['nair', 'hand', 'bar', 'wa', 'bro'];

/** Checks one change and returns the value to save. */
export function checkRecord(collection, before, after, access) {
  const rule = RULES[collection];
  if (!rule) refuse();
  rule({ before, after, access });
  return after;
}

export function checkValue(name, id, before, after, access) {
  if (name === 'settings') {
    if (id === 'feat') {
      access.need('site', EDIT);
      if (FEATURE_SWITCHES.some((key) => !!before[key] !== !!after?.[key])) access.need('site', APPROVE);
      return after;
    }
    const area = SETTING_AREAS[id];
    if (!area || !after) refuse();
    access.need(...area);
    return after;
  }
  if (name === 'seo') access.need('seo', EDIT);
  else if (name === 'draft') access.need('pages', EDIT);
  else if (name === 'live') access.need('pages', APPROVE);
  else refuse();
  return after;
}

/** The area whose permission is needed to put a record in the bin or to bring it back. */
export const isMap = (name) => name in MAPS;
export { VIEW, EDIT, APPROVE };
