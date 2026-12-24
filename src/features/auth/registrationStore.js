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
