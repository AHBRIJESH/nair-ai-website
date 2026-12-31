import { requireUser } from '@/server/auth/sessions';
import { route } from '@/server/http';
import { saveUpload } from '@/server/services/uploads';

export const POST = route(async (request) => {
  await requireUser();
  return saveUpload((await request.formData()).get('file'));
});
