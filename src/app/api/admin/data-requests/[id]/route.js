import { answerDataRequest } from '@/server/admin/sync';
import { requireUser } from '@/server/auth/sessions';
import { route } from '@/server/http';

export const POST = route(async (request, { id }) => answerDataRequest(await requireUser(), id));
