import { limitRate, readJson, route } from '@/server/http';
import { subscribe } from '@/server/services/enquiries';

export const POST = route(async (request) => {
  limitRate(request, 'subscribers', { max: 6, seconds: 600 });
  return subscribe(await readJson(request));
});
