import { limitRate, readJson, route } from '@/server/http';
import { likeArticle } from '@/server/services/enquiries';

export const POST = route(async (request, { article }) => {
  limitRate(request, 'likes', { max: 20, seconds: 600 });
  return likeArticle(article, await readJson(request));
});
