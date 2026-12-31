import { limitRate, readJson, route } from '@/server/http';
import { requestReset } from '@/server/auth/sign-in';

export const POST = route(async (request) => {
  limitRate(request, 'forgot', { max: 6, seconds: 600 });
  return requestReset(await readJson(request));
});
