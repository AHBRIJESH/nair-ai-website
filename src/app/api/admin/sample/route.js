import { removeSampleData } from '@/server/admin/sync';
import { requireUser } from '@/server/auth/sessions';
import { route } from '@/server/http';

export const DELETE = route(async () => removeSampleData(await requireUser()));
