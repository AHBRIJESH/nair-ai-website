import { sql } from '@/server/db';
import { route } from '@/server/http';

export const dynamic = 'force-dynamic';

/** Used by Docker and by monitoring tools. */
export const GET = route(() => {
  sql('SELECT 1').get();
  return { ok: true };
});
