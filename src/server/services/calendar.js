const stamp = (time) => new Date(time).toISOString().replace(/[-:]|\.\d{3}/g, '');
const escape = (text) =>
  String(text)
    .replace(/([\\;,])/g, '\\$1')
    .replace(/\n/g, '\\n');

/** A calendar invitation that Gmail, Outlook and Apple Calendar understand. */
export const calendarInvitation = ({ id, start, minutes, title, organizer, guest, cancelled }) =>
  [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//NAIR.AI//Website//EN',
    `METHOD:${cancelled ? 'CANCEL' : 'REQUEST'}`,
    'BEGIN:VEVENT',
    `UID:${id}@nair.ai`,
    `DTSTAMP:${stamp(Date.now())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(start + minutes * 60000)}`,
    `SEQUENCE:${Math.floor(Date.now() / 1000)}`,
    `STATUS:${cancelled ? 'CANCELLED' : 'CONFIRMED'}`,
    `SUMMARY:${escape(title)}`,
    `ORGANIZER:mailto:${organizer}`,
    `ATTENDEE;ROLE=REQ-PARTICIPANT:mailto:${guest}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
