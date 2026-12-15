/**
 * Signed-in customer session (in memory).
 *
 *   user     – from POST /auth/login or GET /auth/me; `user.customer` is the
 *              short account summary (name, status, Customer ID, canBook …)
 *   profile  – full customer profile from GET /customers/me (loaded on demand)
 *
 * The token itself is kept in storage (STORAGE_KEYS.AUTH_TOKEN).
 * Every screen reads the customer from here, so it always shows the
 * account that is signed in – never another customer's data.
 */
const EMPTY_SESSION = { user: null, profile: null };

const createSessionStore = () => {
  let session = EMPTY_SESSION;
  const listeners = new Set();
  const notify = () => listeners.forEach(listener => listener());

  return {
    get: () => session,
    /** Signs a user in: drops any profile cached for a previous account. */
    setUser: user => {
      session = { user, profile: null };
      notify();
    },
    setProfile: profile => {
      session = { ...session, profile };
      notify();
    },
    clear: () => {
      session = EMPTY_SESSION;
      notify();
    },
    subscribe: listener => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
};

export const sessionStore = createSessionStore();
