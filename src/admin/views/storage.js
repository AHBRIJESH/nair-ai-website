import { api } from '../api';
import { escapeHtml, sizeOf, timeAgo } from '../format';
import { icon } from '../icons';
import { actions } from '../registry';
import { render } from '../shell';
import { app } from '../state';
import { reload } from '../store';
import { box, button, modal, tag, toast } from '../ui';

const COMMON_DETAILS = [
  ['h', 'Host address', 'db.example.com'],
  ['port', 'Port', ''],
  ['db', 'Database name', 'nairai'],
  ['u', 'User name', 'nairai_app'],
  ['pw', 'Password', '', 1],
];
const DATABASES = [
  [
    'postgres',
    'PostgreSQL',
    'ok',
    COMMON_DETAILS,
    '5432',
    'Also for Amazon RDS, Google Cloud SQL, Azure and Neon when they run PostgreSQL.',
  ],
  ['mysql', 'MySQL or MariaDB', 'ok', COMMON_DETAILS, '3306', 'Also for most web hosting companies.'],
  [
    'oracle',
    'Oracle Database',
    'ok',
    [
      ['h', 'Host address', 'adb.us-ashburn-1.oraclecloud.com'],
      ['port', 'Port', ''],
      ['svc', 'Service name', 'nairai_high'],
      ['u', 'User name', 'NAIRAI_APP'],
      ['pw', 'Password', '', 1],
    ],
    '1521',
    'An Oracle cloud database also needs its wallet file.',
  ],
  [
    'supabase',
    'Supabase',
    'ok',
    COMMON_DETAILS,
    '5432',
    'Supabase runs PostgreSQL. The details are under Project settings, Database.',
  ],
  ['mssql', 'Microsoft SQL Server', 'add', COMMON_DETAILS, '1433', 'Also for Azure SQL.'],
  [
    'mongo',
    'MongoDB',
    'add',
    [
      ['uri', 'Connection address', 'mongodb+srv://cluster0.example.net', 1],
      ['db', 'Database name', 'nairai'],
    ],
    '',
    'The connection address holds the password, so treat it like one.',
  ],
  [
    'firestore',
    'Google Firebase (Firestore)',
    'more',
    [
      ['pid', 'Project ID', 'nairai-website'],
      ['reg', 'Region', 'nam5'],
      ['key', 'Service account key (JSON)', '', 1],
    ],
    '',
    'Stores data in a different way, so parts of the panel must be rebuilt for it.',
  ],
  [
    'other',
    'Another database',
    'more',
    [
      ['kind', 'Name of the database', ''],
      ['h', 'Address', ''],
      ['u', 'User name', ''],
      ['pw', 'Password', '', 1],
    ],
    '',
    'Tell us the name first, so we can check that it fits.',
  ],
];
const KEY_DETAILS = [
  ['ak', 'Access key ID', 'AKIAEXAMPLE'],
  ['sk', 'Secret access key', '', 1],
];
const FILE_SERVICES = [
  [
    's3',
    'Amazon S3',
    'ok',
    [['b', 'Bucket name', 'nairai-media'], ['reg', 'Region', 'us-east-1'], ...KEY_DETAILS],
    '',
    '',
  ],
  [
    'gcs',
    'Google Cloud or Firebase Storage',
    'ok',
    [
      ['b', 'Bucket name', 'nairai-media'],
      ['pid', 'Project ID', 'nairai-website'],
      ['key', 'Service account key (JSON)', '', 1],
    ],
    '',
    '',
  ],
  [
    'azure',
    'Azure Blob Storage',
    'ok',
    [
      ['acc', 'Storage account name', 'nairaimedia'],
      ['b', 'Container name', 'media'],
      ['sk', 'Account key', '', 1],
    ],
    '',
    '',
  ],
  [
    'r2',
    'Cloudflare R2',
    'ok',
    [['acc', 'Account ID', '0a1b2c3d4e'], ['b', 'Bucket name', 'nairai-media'], ...KEY_DETAILS],
    '',
    '',
  ],
  [
    'spaces',
    'DigitalOcean Spaces',
    'ok',
    [['b', 'Space name', 'nairai-media'], ['reg', 'Region', 'nyc3'], ...KEY_DETAILS],
    '',
    '',
  ],
  [
    'oci',
    'Oracle Object Storage',
    'ok',
    [
      ['ns', 'Namespace', 'axexample'],
      ['b', 'Bucket name', 'nairai-media'],
      ['reg', 'Region', 'us-ashburn-1'],
      ...KEY_DETAILS,
    ],
    '',
    '',
  ],
  [
    'cloudinary',
    'Cloudinary',
    'ok',
    [
      ['cn', 'Cloud name', 'nairai'],
      ['ak', 'API key', '1234567890'],
      ['sk', 'API secret', '', 1],
    ],
    '',
    '',
  ],
  [
    's3c',
    'Another storage service',
    'add',
    [
      ['ep', 'Endpoint address', 'https://storage.example.com'],
      ['b', 'Bucket name', 'nairai-media'],
      ['reg', 'Region', ''],
      ...KEY_DETAILS,
    ],
    '',
    'Works when the service says it is S3-compatible. Most are.',
  ],
];
const serviceOf = (k, id) => (k === 'db' ? DATABASES : FILE_SERVICES).find((p) => p[0] === id);

const SERVICE_STATUS = {
  ok: ['Ready to use', 'good'],
  add: ['Needs a small add-on', 'blue'],
  more: ['Needs extra development', 'warn'],
};

const recordCounts = () => [
  ['Visits', app.db.visits.length],
  ['Follow-ups', app.db.leads.length],
  ['Clients', app.db.clients.length],
  ['Invoices', app.db.invoices.length],
  ['Articles', app.db.posts.length],
  ['Events', app.db.events.length],
  ['Users', app.db.users.length],
  ['Activity log', app.db.audit.length],
];

const neededDetails = (k, id) => {
  const p = serviceOf(k, id);
  return p[3].map((f) => f[1] + (f[0] === 'port' && p[4] ? ' (usually ' + p[4] + ')' : ''));
};

/** Database and files: where the data is, how much there is, and what a move to another service needs. */
export function dataView(ed) {
  const k = app.view.dk || 'db',
    L = k === 'db' ? DATABASES : FILE_SERVICES,
    p = serviceOf(k, app.view.dp) || L[0],
    y = app.db.system,
    up = y.uploads || {
      files: 0,
      kb: 0,
    };
  return `<div class="g2">${box('Database', `<p class="mut">Words and numbers: visitors, clients, invoices, articles.</p><p class="dnow">${icon('list')}<b>SQLite, on the web server</b></p><ul class="dcn">${[...recordCounts(), ['Size', sizeOf(y.databaseKb)], ['Last copy', y.lastBackup ? timeAgo(y.lastBackup) : 'None yet']].map((c) => `<li><span>${c[0]}</span><b>${c[1]}</b></li>`).join('')}</ul>${ed ? button('Make a copy now', 'dcp', '', 'pri') : ''}`)}${box('Pictures and files', `<p class="mut">Photos, logos and attachments.</p><p class="dnow">${icon('img')}<b>The web server itself</b></p><ul class="dcn"><li><span>Uploaded files</span><b>${up.files}</b></li><li><span>Size</span><b>${sizeOf(up.kb)}</b></li></ul><div class="dmap"><div><b>Database</b><span>“AI for clinics” + the address of its picture</span></div><i aria-hidden="true">${icon('right')}</i><div><b>File storage</b><span>The picture itself</span></div></div><p class="mut">The database keeps only the address of each picture, so a page fetches exactly the picture it needs.</p>`)}</div>${box(
    'Moving to another service',
    `<p class="mut">Your developer can move the data when the website grows. Choose a service to see what to ask your provider for.</p><div class="fg two"><label class="f"><span>What for</span><select data-dk="k"><option value="db"${k === 'db' ? ' selected' : ''}>Database</option><option value="fs"${k === 'fs' ? ' selected' : ''}>Pictures and files</option></select></label><label class="f"><span>Service</span><select data-dk="p">${L.map((x) => `<option value="${x[0]}"${x === p ? ' selected' : ''}>${escapeHtml(x[1])}</option>`).join('')}</select></label></div><p>${tag(...SERVICE_STATUS[p[2]])}</p><ul class="dnl">${neededDetails(
      k,
      p[0],
    )
      .map((x) => `<li>${icon('ok', 18)}${escapeHtml(x)}</li>`)
      .join(
        '',
      )}</ul>${p[5] ? `<p class="mut">${escapeHtml(p[5])}</p>` : ''}${button('Copy this list', 'dcopy', k + '|' + p[0], '', 'file')}`,
  )}`;
}

actions.dcp = () =>
  api('/api/admin/backup', {
    method: 'POST',
  })
    .then(async () => {
      await reload();
      render();
      toast('The copy is ready');
    })
    .catch((error) => toast(error.message, 'bad'));

actions.dcopy = (v) => {
  const [k, id] = v.split('|'),
    p = serviceOf(k, id),
    t =
      'For ' +
      p[1] +
      ' we need:\n' +
      neededDetails(k, id)
        .map((x) => '- ' + x)
        .join('\n') +
      '\n\nPlease do not send passwords or keys in chat or email. Your developer adds them on the server.';
  const ok = () => toast('Copied. Paste it into your message.');
  navigator.clipboard && navigator.clipboard.writeText
    ? navigator.clipboard
        .writeText(t)
        .then(ok)
        .catch(() =>
          modal('Copy this list', `<textarea rows="10">${escapeHtml(t)}</textarea>`, () => true, ''),
        )
    : modal('Copy this list', `<textarea rows="10">${escapeHtml(t)}</textarea>`, () => true, '');
};
