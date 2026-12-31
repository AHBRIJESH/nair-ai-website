import { limitRate, readJson, route } from '@/server/http';
import { saveEstimate } from '@/server/services/enquiries';

export const POST = route(async (request) => {
  limitRate(request, 'estimates', { max: 60, seconds: 600 });
  return saveEstimate(await readJson(request));
});
