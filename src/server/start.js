import { createPasswordLink } from './auth/sign-in';
import { checkNewPassword, setPassword } from './auth/passwords';
import { startScheduler } from './scheduler';
import { createOwner, installStarterContent } from './setup';

/** Prepares the database, creates the first owner and starts the background work. */
export async function startServer() {
  installStarterContent();
  const email = (process.env.OWNER_EMAIL || '').trim();
  const owner = email && createOwner({ name: (process.env.OWNER_NAME || 'Owner').trim(), email });
  if (owner) {
    const password = process.env.OWNER_PASSWORD || '';
    if (password) {
      checkNewPassword(password, owner);
      await setPassword(owner.id, password);
    } else {
      console.log(`The owner account is ready. Choose a password here:\n${createPasswordLink(owner.id, 72)}`);
    }
  }
  startScheduler();
}
