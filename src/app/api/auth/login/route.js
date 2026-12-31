import { limitRate, readJson, route } from '@/server/http';
import { signIn } from '@/server/auth/sign-in';

export const POST = route(async (request) => {
  limitRate(request, 'login', { max: 30, seconds: 600 });
  return signIn(await readJson(request), request);
});
