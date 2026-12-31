import { limitRate, readJson, route } from '@/server/http';
import { recordVisit } from '@/server/services/visits';

export const POST = route(async (request) => {
  limitRate(request, 'visits', { max: 240, seconds: 600 });
  return recordVisit(await readJson(request, 64 * 1024), request);
});
