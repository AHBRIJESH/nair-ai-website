import { moveToBin } from '../bin';
import { DAY, currentTime, escapeHtml, formatDateTime, inputDateTime, newId, timeAgo } from '../format';
import { icon } from '../icons';
import { can, need, pictureOf } from '../permissions';
import { actions, views } from '../registry';
import { go } from '../router';
import { render } from '../shell';
import { app } from '../state';
import { log, save } from '../store';
import { ask, box, button, field, head, table, tag, toast, toggle } from '../ui';
import { media } from './media';
import { missingView } from './visits';

views.events = (id) => {
  const ed = can('events', 2);
  if (!id)
    return (
      head(
        'Events',
        'Shown on the Events page of the website, with seat requests.',
        ed ? button('Add an event', 'enew', '', 'pri', 'plus') : '',
      ) +
      box(
        '',
        table(
          ['', 'Event', 'When', 'Place', '>Seats taken', 'On the website'],
          [...app.db.events]
            .sort((a, b) => a.at - b.at)
            .map((e) => ({
              p: 'events/' + e.id,
              c: [
                `<img class="th" src="${escapeHtml(pictureOf(e.img))}" alt="">`,
                `<b>${escapeHtml(e.t)}</b>`,
                formatDateTime(e.at) + (e.at < currentTime() ? '<small>Finished</small>' : ''),
                escapeHtml(e.place),
                e.reg.length + ' of ' + e.seats,
                can('events', 3) ? toggle(e.on, 'eon', e.id, 'Show ' + e.t) : e.on ? 'Yes' : 'No',
              ],
            })),
          'No events yet.',
        ),
      )
    );
  const e = app.db.events.find((x) => x.id === id);
  if (!e) return missingView('This event was removed.', 'events');
  return (
    head(
      escapeHtml(e.t),
      `${tag(e.on ? 'Live' : 'Hidden', e.on ? 'good' : 'mute')} ${formatDateTime(e.at)}`,
      (e.on ? `<a class="b" href="/events" target="_blank" rel="noopener">${icon('ext', 18)}View</a>` : '') +
        (can('events', 3) ? button(e.on ? 'Hide' : 'Publish', 'eon', id, e.on ? '' : 'pri') : '') +
        (ed ? button('Delete', 'edel', id) : ''),
    ) +
    `<div class="g21">${box(
      '',
      `<form data-form="event" data-id="${id}">${field('Name', 't', e.t)}<div class="fg two">${field(
        'Starts',
        'at',
        inputDateTime(e.at),
        {
          type: 'datetime-local',
        },
      )}${field('Minutes', 'min', e.min, {
        type: 'number',
      })}${field('Place', 'place', e.place)}${field('Seats', 'seats', e.seats, {
        type: 'number',
      })}</div>${field('About the event', 'sum', e.sum, {
        area: 4,
      })}<div class="eim"><img src="${escapeHtml(pictureOf(e.img))}" alt="">${ed ? button('Change picture', 'eimg', id, 'sm') : ''}</div>${ed ? '<button class="b pri" type="submit">Save event</button>' : ''}</form>`,
    )}${box(
      'Seat requests',
      table(
        ['Name', 'Email', 'When'],
        e.reg.map((r) => ({
          c: [escapeHtml(r.n), escapeHtml(r.em), timeAgo(r.at)],
        })),
        'Nobody has reserved a seat yet.',
      ),
    )}</div>`
  );
};

actions.enew = () => {
  if (!need('events')) return;
  const e = {
    id: newId('E'),
    t: 'New event',
    at: currentTime() + 14 * DAY,
    min: 45,
    place: 'Online',
    sum: '',
    img: 'art-workshop',
    seats: 30,
    reg: [],
    on: false,
  };
  app.db.events.push(e);
  log('Added an event', e.t, 'events');
  save();
  go('events/' + e.id, 'push');
};

actions.eon = (id) => {
  if (!need('events', 3)) return;
  const e = app.db.events.find((x) => x.id === id);
  e.on = !e.on;
  log(e.on ? 'Published an event' : 'Hid an event', e.t, 'events');
  save();
  render();
  toast(e.on ? 'The event is on the website' : 'The event is hidden');
};

actions.eimg = (id) =>
  media((s, m) => {
    app.db.events.find((x) => x.id === id).img = m || s;
    save();
    render();
  });

actions.edel = (id) =>
  ask(
    'Delete this event?',
    'It moves to the bin in Settings.',
    () => {
      const i = app.db.events.findIndex((x) => x.id === id);
      moveToBin('events', i, app.db.events[i].t);
      go('events');
    },
    'Delete',
  );
