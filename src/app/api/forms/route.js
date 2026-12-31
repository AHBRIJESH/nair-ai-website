import { limitRate, readJson, route } from '@/server/http';
import { countForm } from '@/server/services/visits';

export const POST = route(async (request) => {
  limitRate(request, 'forms', { max: 60, seconds: 600 });
  countForm((await readJson(request)).name, 'start');
});
