import { limitRate, readJson, route } from '@/server/http';
import { receiveEnquiry } from '@/server/services/enquiries';

export const POST = route(async (request) => {
  limitRate(request, 'enquiries', { max: 10, seconds: 600 });
  const { source, ...input } = await readJson(request);
  return receiveEnquiry({ ...input, source: source === 'popup' ? 'popup' : 'contact' });
});
