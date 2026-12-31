import { requireUser } from '@/server/auth/sessions';
import { readJson, route } from '@/server/http';
import { logActivity } from '@/server/services/activity';
import { backupDatabase, exportRecords, restoreRecords } from '@/server/services/backup';

export const dynamic = 'force-dynamic';

/** Downloads every record as one file. */
export const GET = route(async () => {
  const { user, need } = await requireUser();
  need('settings', 3);
  logActivity(user, { act: 'Downloaded a backup', tar: 'Everything', mod: 'settings' });
  const name = `nair-backup-${new Date().toISOString().slice(0, 10)}.json`;
  return new Response(JSON.stringify(exportRecords()), {
    headers: {
      'Content-Type': 'application/json',
      'Content-Disposition': `attachment; filename="${name}"`,
      'Cache-Control': 'no-store',
    },
  });
});

/** Makes a copy on the server now. */
export const POST = route(async () => {
  const { user, need } = await requireUser();
  need('settings', 2);
  const file = await backupDatabase();
  logActivity(user, { act: 'Made a backup', tar: file, mod: 'settings' });
  return { file };
});

/** Puts the records of a downloaded file back. */
export const PUT = route(async (request) => {
  const { user, need } = await requireUser();
  need('settings', 3);
  await restoreRecords(await readJson(request, 200 * 1024 * 1024));
  logActivity(user, { act: 'Restored a backup', tar: 'Everything', mod: 'settings' });
});
