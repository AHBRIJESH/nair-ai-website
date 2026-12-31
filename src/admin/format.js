/* Dates, numbers and money as words. */

export const escapeHtml = (s) =>
  String(s == null ? '' : s).replace(
    /[&<>"]/g,
    (c) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
      })[c],
  );

export const newId = (p) =>
  p +
  [...crypto.getRandomValues(new Uint8Array(5))]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
export const currentTime = () => Date.now();
export const DAY = 864e5;
export const copyOf = (o) => JSON.parse(JSON.stringify(o));

export const money = (n, d = 0) =>
  '$' +
  Number(n || 0).toLocaleString('en-US', {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });

export const formatNumber = (n) => Number(n || 0).toLocaleString('en-US');
export const formatPercent = (n) => (n * 100).toFixed(n < 0.1 ? 1 : 0) + '%';

export const formatDate = (
  t,
  o = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  },
) => new Date(t).toLocaleDateString('en-US', o);

export const formatTime = (t) =>
  new Date(t).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

export const formatDateTime = (t) =>
  formatDate(t, {
    month: 'short',
    day: 'numeric',
  }) +
  ', ' +
  formatTime(t);

export const timeAgo = (t) => {
  const s = (currentTime() - t) / 1000;
  return s < 60
    ? 'just now'
    : s < 3600
      ? Math.floor(s / 60) + ' min ago'
      : s < 86400
        ? Math.floor(s / 3600) + ' h ago'
        : s < 172800
          ? 'yesterday'
          : s < 864e3
            ? Math.floor(s / 86400) + ' days ago'
            : formatDate(t);
};

export const formatDuration = (s) =>
  s >= 3600
    ? Math.floor(s / 3600) + ' h ' + Math.round((s % 3600) / 60) + ' min'
    : s < 60
      ? Math.round(s) + ' s'
      : Math.floor(s / 60) + ' min ' + String(Math.round(s % 60)).padStart(2, '0') + ' s';
export const sizeOf = (kb) =>
  kb == null ? '' : kb < 1024 ? Math.round(kb) + ' KB' : (kb / 1024).toFixed(1) + ' MB';

export const inputDateTime = (t) => {
  const d = new Date(t - new Date(t).getTimezoneOffset() * 6e4);
  return d.toISOString().slice(0, 16);
};

export const isoDay = (t) => inputDateTime(t).slice(0, 10);
