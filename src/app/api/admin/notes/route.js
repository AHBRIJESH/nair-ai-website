import { markNotesSeen } from '@/server/admin/state';
import { requireUser } from '@/server/auth/sessions';
import { route } from '@/server/http';

export const POST = route(async () => markNotesSeen((await requireUser()).user.id));
