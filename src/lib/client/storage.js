/** Small per-visitor preferences. Everything the business needs is kept on the server. */
const PREFIX = 'nair_';

const storage = {
  get(key, fallback) {
    if (typeof window === 'undefined') return fallback;
    try {
      const value = JSON.parse(localStorage.getItem(PREFIX + key));
      return value == null ? fallback : value;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      // Private windows can refuse storage. The page works without it.
    }
  },
};

export default storage;
