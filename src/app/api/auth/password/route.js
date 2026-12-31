import { limitRate, readJson, route } from '@/server/http';
import { changePassword, choosePassword } from '@/server/auth/sign-in';
import { requireUser } from '@/server/auth/sessions';

/** With a link from an email, or with the current password of the person who is signed in. */
export const POST = route(async (request) => {
  limitRate(request, 'password', { max: 15, seconds: 600 });
  const input = await readJson(request);
  if (input.link) return choosePassword(input);
  const { user, session } = await requireUser();
  return changePassword(user, session, input);
});
