import { requireUser } from '@/server/auth/sessions';
import { fullState } from '@/server/admin/state';
import { route } from '@/server/http';

export const dynamic = 'force-dynamic';

export const GET = route(async () => fullState(await requireUser()));
