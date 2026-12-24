const EMPTY_SESSION = { user: null, profile: null };

const createSessionStore = () => {
  let session = EMPTY_SESSION;
  const listeners = new Set();
  const notify = () => listeners.forEach(listener => listener());

  return {
    get: () => session,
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
