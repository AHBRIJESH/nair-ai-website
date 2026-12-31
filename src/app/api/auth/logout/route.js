import { route } from '@/server/http';
import { signOut } from '@/server/auth/sessions';
import { get } from '@/server/db/records';
import { logActivity } from '@/server/services/activity';
import { markStaffAvailable } from '@/server/services/conversations';

export const POST = route(async () => {
  const session = await signOut();
  if (!session) return;
  markStaffAvailable(session.user_id, false);
  logActivity(get('users', session.user_id), { act: 'Signed out', mod: 'audit' });
});
