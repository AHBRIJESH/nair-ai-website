import { requireUser } from '@/server/auth/sessions';
import { readJson, route } from '@/server/http';
import { staffRequest } from '@/server/services/conversations';

export const POST = route(async (request, { id }) => {
  const { user, need } = await requireUser();
  need('nair', 2);
  return staffRequest(user, id, await readJson(request));
});
