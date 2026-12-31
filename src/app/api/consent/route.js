import { limitRate, readJson, route } from '@/server/http';
import { saveConsent } from '@/server/services/enquiries';

export const POST = route(async (request) => {
  limitRate(request, 'consent', { max: 20, seconds: 600 });
  return saveConsent(await readJson(request));
});
