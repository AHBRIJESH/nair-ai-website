import { limitRate, readJson, route } from '@/server/http';
import { addComment } from '@/server/services/enquiries';

export const POST = route(async (request, { article }) => {
  limitRate(request, 'comments', { max: 6, seconds: 600 });
  return addComment(article, await readJson(request));
});
