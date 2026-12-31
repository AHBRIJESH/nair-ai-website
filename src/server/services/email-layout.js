import { config } from '../config';
import { get, setting } from '../db/records';

const escape = (value) =>
  String(value ?? '').replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
  );

export const absoluteUrl = (address) => (address?.startsWith('/') ? config.siteUrl + address : address || '');

const paragraphs = (text) =>
  String(text || '')
    .split(/\n\s*\n/)
    .filter((part) => part.trim())
    .map((part) => `<p style="margin:0 0 16px">${escape(part.trim()).replace(/\n/g, '<br>')}</p>`)
    .join('');

const logo = () => {
  const { logo: picture, name } = setting('brand');
  if (picture && !/\.svg$/i.test(picture)) {
    return `<img src="${escape(absoluteUrl(picture))}" alt="${escape(name)}" height="28" style="display:block;height:28px">`;
  }
  return '<b style="font-size:24px;letter-spacing:-0.5px;color:#0D2A6B">N<span style="color:#E3101E">A</span>IR<span style="color:#E3101E">.AI</span></b>';
};

/** One layout for every email: logo, heading, words, an optional table and an optional button. */
export function layout({ heading, body, table, buttonText, buttonLink, footer = '' }) {
  const { address, email } = setting('links');
  const rows = (table || [])
    .map(
      ([name, value]) =>
        `<tr><td style="padding:10px 0;border-bottom:1px solid #DDE6F5">${escape(name)}</td><td style="padding:10px 0;border-bottom:1px solid #DDE6F5;text-align:right;white-space:nowrap"><b>${escape(value)}</b></td></tr>`,
    )
    .join('');
  const button = buttonText
    ? `<p style="margin:26px 0 8px"><a href="${escape(absoluteUrl(buttonLink))}" style="display:inline-block;background:#C8000F;color:#fff;text-decoration:none;font-weight:700;padding:14px 22px;border-radius:12px">${escape(buttonText)}</a></p>`
    : '';
  return `<!doctype html><html lang="en"><body style="margin:0;background:#EFF5FF;font:16px/1.6 Arial,Helvetica,sans-serif;color:#06142E">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 14px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border-radius:18px"><tr><td style="padding:34px 32px">
${logo()}<h1 style="font-size:25px;line-height:1.25;margin:26px 0 14px">${escape(heading)}</h1>
${paragraphs(body)}${rows ? `<table width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 16px">${rows}</table>` : ''}${button}
<p style="margin:30px 0 0;padding-top:18px;border-top:1px solid #DDE6F5;font-size:13px;color:#52617C">${escape(address)}. ${escape(email)}${footer}</p>
</td></tr></table></td></tr></table></body></html>`;
}

/** The same message without design, for mail programs that show only words. */
export const plainText = ({ heading, body, table, buttonText, buttonLink }) =>
  [
    heading,
    body,
    ...(table || []).map((row) => row.join(': ')),
    buttonText && `${buttonText}: ${absoluteUrl(buttonLink)}`,
  ]
    .filter(Boolean)
    .join('\n\n');

export const findTemplate = (id) => get('mails', id);
