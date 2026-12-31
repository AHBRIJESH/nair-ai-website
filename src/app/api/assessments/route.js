import { limitRate, readJson, route } from '@/server/http';
import { saveAssessment } from '@/server/services/enquiries';

export const POST = route(async (request) => {
  limitRate(request, 'assessments', { max: 20, seconds: 600 });
  return saveAssessment(await readJson(request));
});
