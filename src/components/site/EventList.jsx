'use client';

import { useState } from 'react';
import { submit } from '@/lib/client/api';
import { dateAndTime, dayOfMonth, monthName } from '@/lib/dates';
import { useSite } from './SiteProvider';

const EVENT_LINE = '2px solid #B9CDEE';

export default function EventList() {
  const events = useSite().data.events || [];
  if (events.length) return events.map((event) => <EventItem key={event.id} event={event} />);
  return (
    <div style={{ padding: '50px 0', borderTop: EVENT_LINE }}>
      <h2 className="h2">No event is open right now</h2>
      <p className="lead" style={{ margin: '14px 0 24px' }}>
        New dates appear here first.
      </p>
      <a className="btn red" href="/contact">
        Talk to us instead
      </a>
    </div>
  );
}

function EventItem({ event }) {
  return (
    <article className="two" style={{ padding: '44px 0', borderTop: EVENT_LINE, alignItems: 'center' }}>
      <div style={{ position: 'relative' }}>
        <img
          src={event.img}
          alt=""
          style={{ width: '100%', height: '380px', objectFit: 'cover', borderRadius: '28px' }}
        />
        <span
          style={{
            position: 'absolute',
            left: '22px',
            top: '22px',
            background: '#fff',
            borderRadius: '18px',
            padding: '12px 20px',
            textAlign: 'center',
            font: '800 40px/1 Manrope,sans-serif',
            color: '#0D2A6B',
          }}
        >
          {dayOfMonth(event.at)}
          <small style={{ display: 'block', font: '600 16px/1.4 Inter,sans-serif', color: '#C40511' }}>
            {monthName(event.at)}
          </small>
        </span>
      </div>
      <div>
        <h2 className="h2">{event.t}</h2>
        <p style={{ fontWeight: 600, color: '#0D2A6B', marginTop: '12px' }}>
          {dateAndTime(event.at)}, New York time, {event.min} minutes. {event.place}
        </p>
        <p className="lead" style={{ marginTop: '12px' }}>
          {event.sum}
        </p>
        <SeatForm event={event} />
      </div>
    </article>
  );
}

function SeatForm({ event }) {
  const [status, setStatus] = useState({ sending: false, done: false, error: '' });

  const reserve = async (submitEvent) => {
    submitEvent.preventDefault();
    const { name, email } = submitEvent.target.elements;
    setStatus({ sending: true, done: false, error: '' });
    try {
      await submit(`/api/events/${event.id}`, { name: name.value, email: email.value });
      setStatus({ sending: false, done: true, error: '' });
    } catch (error) {
      setStatus({ sending: false, done: false, error: error.message });
    }
  };

  if (status.done) {
    return (
      <p role="status" style={{ marginTop: '22px', fontWeight: 600, color: '#0D2A6B' }}>
        Thank you. Your seat is reserved.
      </p>
    );
  }
  if (event.left <= 0) return <p style={{ marginTop: '18px', fontWeight: 600 }}>This event is full.</p>;

  return (
    <>
      <form
        onSubmit={reserve}
        style={{
          display: 'grid',
          gap: '12px',
          marginTop: '22px',
          maxWidth: '380px',
          justifyItems: 'stretch',
        }}
      >
        <label className="f">
          Your name
          <input name="name" autoComplete="name" required maxLength={120} />
        </label>
        <label className="f">
          Email
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
        </label>
        {status.error ? (
          <p className="err" role="alert">
            {status.error}
          </p>
        ) : null}
        <button className="btn red" type="submit" disabled={status.sending}>
          {status.sending ? 'Sending' : 'Reserve a seat'}
        </button>
      </form>
      <p className="note" style={{ marginTop: '10px' }}>
        {event.left} seats left
      </p>
    </>
  );
}
