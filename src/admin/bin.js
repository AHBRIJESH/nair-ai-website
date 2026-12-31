import { app } from './state';
import { log, save, sendToBin } from './store';
import { toast } from './ui';

/** Moves a record to the bin. It can be restored under Settings. */
export const moveToBin = (L, i, n) => {
  const [x] = app.db[L].splice(i, 1);
  sendToBin(L, x, n);
  log('Deleted', n, app.route[0]);
  save();
  toast(n + ' moved to the bin');
};
