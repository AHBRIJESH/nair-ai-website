import { HttpError } from './http';

const CONTROL_CHARACTERS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const EMAIL = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;

export const cleanText = (value, max = 200) =>
  (typeof value === 'string' ? value : value == null ? '' : String(value))
    .replace(CONTROL_CHARACTERS, '')
    .trim()
    .slice(0, max);

export const cleanLine = (value, max = 200) => cleanText(value, max).replace(/\s+/g, ' ');

export const isEmail = (value) => EMAIL.test(value) && value.length <= 200;

export function requireEmail(value) {
  const email = cleanLine(value, 200);
  if (!isEmail(email)) throw new HttpError(400, 'Please enter a valid email address.');
  return email;
}

export function requireLine(value, message, max) {
  const line = cleanLine(value, max);
  if (!line) throw new HttpError(400, message);
  return line;
}

export const cleanPath = (value) => (/^\/[\w\-/.]*$/.test(value || '') ? value.slice(0, 200) : '/');
export const cleanVisitId = (value) => (/^S-[0-9A-F]{6,16}$/.test(value || '') ? value : '');
export const cleanNumber = (value, min, max) => Math.min(max, Math.max(min, Number(value) || 0));
