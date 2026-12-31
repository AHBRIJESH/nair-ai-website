/* Printable copies of reports, proposals and invoices. */
import { escapeHtml } from './format';
import { LOGO } from './icons';
import { app } from './state';
import { log, save } from './store';
import { toast } from './ui';

export function printDoc(t, b) {
  log('Created a printable copy', t, app.route[0]);
  save();
  const w = open('', '_blank');
  if (!w) return toast('Allow pop-ups to open the printable copy', 'bad');
  w.document.write(
    `<!doctype html><title>${escapeHtml(t)}</title><style>body{font:15px/1.55 Inter,system-ui,sans-serif;color:#06142E;max-width:760px;margin:48px auto;padding:0 24px}h1{font-size:30px;margin:24px 0 6px}h2{font-size:18px;margin:28px 0 6px}table{width:100%;border-collapse:collapse}td,th{padding:9px 0;border-bottom:1px solid #DDE6F5;text-align:left}td:last-child,th:last-child{text-align:right}p{white-space:pre-line}@media print{button{display:none}}</style>${LOGO.replace('width="150"', 'width="140"')}<h1>${escapeHtml(t)}</h1>${b}<p><button onclick="print()" style="padding:12px 18px">Print or save as PDF</button></p>`,
  );
  w.document.close();
}
