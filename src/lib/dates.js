/** Dates are written in the time zone of the company, so the server and the browser show the same words. */
export const COMPANY_TIME_ZONE = 'America/New_York';

const format = (time, options) =>
  new Intl.DateTimeFormat('en-US', { timeZone: COMPANY_TIME_ZONE, ...options }).format(new Date(time));

export const longDate = (time) => format(time, { month: 'long', day: 'numeric', year: 'numeric' });
export const dayOfMonth = (time) => format(time, { day: 'numeric' });
export const monthName = (time) => format(time, { month: 'long' });
export const dateAndTime = (time) =>
  format(time, { weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' });
