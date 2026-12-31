import { randomBytes } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { config } from '../config';
import { HttpError } from '../http';

const MB = 1024 * 1024;
const MAX_SIZE = 10 * MB;
const root = () => path.join(config.dataDir, 'uploads');

/** File types are recognised by their first bytes, never by the name of the file. */
const TYPES = [
  { ext: 'png', type: 'image/png', test: (b) => b.subarray(0, 4).toString('hex') === '89504e47' },
  { ext: 'jpg', type: 'image/jpeg', test: (b) => b.subarray(0, 3).toString('hex') === 'ffd8ff' },
  { ext: 'gif', type: 'image/gif', test: (b) => b.subarray(0, 4).toString('latin1') === 'GIF8' },
  {
    ext: 'webp',
    type: 'image/webp',
    test: (b) =>
      b.subarray(0, 4).toString('latin1') === 'RIFF' && b.subarray(8, 12).toString('latin1') === 'WEBP',
  },
  { ext: 'pdf', type: 'application/pdf', test: (b) => b.subarray(0, 5).toString('latin1') === '%PDF-' },
  {
    ext: 'docx',
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    test: (b) => b.subarray(0, 4).toString('hex') === '504b0304' && b.includes('word/'),
  },
  { ext: 'doc', type: 'application/msword', test: (b) => b.subarray(0, 4).toString('hex') === 'd0cf11e0' },
  {
    ext: 'svg',
    type: 'image/svg+xml',
    test: (b) =>
      /^\s*(<\?xml[^>]*>\s*)?(<!--[\s\S]*?-->\s*)*(<!DOCTYPE svg[^>]*>\s*)?<svg[\s>]/i.test(
        b.subarray(0, 2000).toString('utf8'),
      ),
  },
];

export async function saveUpload(file) {
  if (!file || typeof file.arrayBuffer !== 'function') throw new HttpError(400, 'Please choose a file.');
  if (file.size > MAX_SIZE) throw new HttpError(413, 'Please choose a file under 10 MB.');
  const bytes = Buffer.from(await file.arrayBuffer());
  const kind = TYPES.find((type) => type.test(bytes));
  if (!kind) throw new HttpError(415, 'Please choose a picture, a PDF or a Word file.');

  const folder = new Date().toISOString().slice(0, 7);
  const name = `${randomBytes(12).toString('hex')}.${kind.ext}`;
  await fs.mkdir(path.join(root(), folder), { recursive: true });
  await fs.writeFile(path.join(root(), folder, name), bytes);
  return { url: `/uploads/${folder}/${name}`, name: file.name || name, kb: Math.round(bytes.length / 1024) };
}

/** Turns a public address into a path on disk. Anything outside the uploads folder is refused. */
export function uploadPath(url) {
  const match = /^\/uploads\/(\d{4}-\d{2})\/([0-9a-f]{24}\.[a-z]{3,4})$/.exec(url || '');
  if (!match) throw new HttpError(404, 'This file does not exist.');
  return path.join(root(), match[1], match[2]);
}

export const typeOf = (name) =>
  TYPES.find((type) => type.ext === path.extname(name).slice(1))?.type || 'application/octet-stream';

export async function uploadsSize() {
  let files = 0;
  let bytes = 0;
  const folders = await fs.readdir(root()).catch(() => []);
  for (const folder of folders) {
    for (const name of await fs.readdir(path.join(root(), folder)).catch(() => [])) {
      files += 1;
      bytes += (await fs.stat(path.join(root(), folder, name))).size;
    }
  }
  return { files, kb: Math.round(bytes / 1024) };
}
