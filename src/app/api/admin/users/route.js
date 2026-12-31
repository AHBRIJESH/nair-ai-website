import { addUser, sendNewLink } from '@/server/admin/users';
import { requireUser } from '@/server/auth/sessions';
import { readJson, route } from '@/server/http';

export const POST = route(async (request) => {
  const access = await requireUser();
  const input = await readJson(request);
  return input.id ? sendNewLink(access, String(input.id)) : addUser(access, input);
});
