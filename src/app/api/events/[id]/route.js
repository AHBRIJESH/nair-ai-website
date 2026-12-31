import { limitRate, readJson, route } from '@/server/http';
import { reserveSeat } from '@/server/services/enquiries';

export const POST = route(async (request, { id }) => {
  limitRate(request, 'events', { max: 10, seconds: 600 });
  return reserveSeat(id, await readJson(request));
});
