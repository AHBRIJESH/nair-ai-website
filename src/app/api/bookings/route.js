import { limitRate, readJson, route } from '@/server/http';
import { bookMeeting, takenTimes } from '@/server/services/enquiries';

export const dynamic = 'force-dynamic';

export const GET = route(() => ({ taken: takenTimes() }));

export const POST = route(async (request) => {
  limitRate(request, 'bookings', { max: 6, seconds: 600 });
  return bookMeeting(await readJson(request));
});
