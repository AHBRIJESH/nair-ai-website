import { limitRate, readJson, route } from '@/server/http';
import { visitorRequest } from '@/server/services/conversations';

export const POST = route(async (request, { id }) => {
  const input = await readJson(request, 64 * 1024);
  if (input.action === 'poll') limitRate(request, 'chat-poll', { max: 1200, seconds: 600 });
  else limitRate(request, 'chat', { max: 200, seconds: 600 });
  return visitorRequest(id, input);
});
