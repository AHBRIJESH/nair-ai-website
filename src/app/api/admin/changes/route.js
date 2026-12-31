import { markActive, requireUser } from '@/server/auth/sessions';
import { changesSince } from '@/server/admin/state';
import { applyChanges } from '@/server/admin/sync';
import { readJson, route } from '@/server/http';
import { markStaffAvailable } from '@/server/services/conversations';

export const dynamic = 'force-dynamic';

/** The panel asks here every few seconds for whatever is new. */
export const GET = route(async (request) => {
  const access = await requireUser();
  const query = new URL(request.url).searchParams;
  if (query.get('active') === '1') markActive(access.session);
  if (access.level('nair') >= 2) markStaffAvailable(access.user.id, access.user.desk !== false);
  return changesSince(Number(query.get('since')) || 0, access);
});

export const POST = route(async (request) => {
  const access = await requireUser();
  markActive(access.session);
  return applyChanges(access, await readJson(request, 8 * 1024 * 1024));
});
