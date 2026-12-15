/**
 * Registration form store.
 *
 * Holds every registration field in one place so that:
 *  - values survive moving back and forth between steps
 *  - each form row subscribes to its OWN field only, so typing in a
 *    field re-renders just that row (no whole-form re-renders)
 *
 * Plain JS store + useSyncExternalStore – no extra dependency.
 */
const createFormStore = () => {
  let values = {};
  const listeners = new Set();

  const notify = () => listeners.forEach(listener => listener());

  return {
    get: key => values[key],
    getAll: () => values,
    set: (key, value) => {
      if (values[key] === value) {
        return;
      }
      values = { ...values, [key]: value };
      notify();
    },
    reset: () => {
      values = {};
      notify();
    },
    subscribe: listener => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
};

export const registrationStore = createFormStore();
