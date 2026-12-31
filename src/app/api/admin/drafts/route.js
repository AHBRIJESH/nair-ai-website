import { requireUser } from '@/server/auth/sessions';
import { route } from '@/server/http';
import { writeDraft } from '@/server/services/drafts';

export const POST = route(async () => {
  const { user, need } = await requireUser();
  need('journal', 2);
  return { id: await writeDraft(user) };
});
