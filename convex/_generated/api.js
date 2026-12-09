const handler = {
  get(_target, prop) {
    if (prop === "__esModule") return false;
    return new Proxy(() => {}, {
      get() { return new Proxy(() => {}, handler); },
      apply() { return undefined; },
    });
  },
};
export const api = new Proxy({}, handler);