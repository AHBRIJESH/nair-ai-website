import { limitRate, readJson, route } from '@/server/http';
import { confirmCode } from '@/server/auth/sign-in';

export const POST = route(async (request) => {
  limitRate(request, 'code', { max: 30, seconds: 600 });
  return confirmCode(await readJson(request), request);
});
