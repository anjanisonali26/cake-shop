// A browser storage entry that React can subscribe to with useSyncExternalStore.
export function createStore<T>(key: string, area: "local" | "session") {
  const listeners = new Set<() => void>();
  let lastRaw: string | null = null;
  let lastValue: T | null = null;

  const storage = () =>
    typeof window === "undefined" ? null : window[`${area}Storage`];

  function get(): T | null {
    let raw: string | null = null;
    try {
      raw = storage()?.getItem(key) ?? null;
    } catch {
      // Storage can be blocked by the browser; behave as if it were empty.
    }
    if (raw !== lastRaw) {
      lastRaw = raw;
      try {
        lastValue = raw ? (JSON.parse(raw) as T) : null;
      } catch {
        lastValue = null;
      }
    }
    return lastValue;
  }

  function set(value: T | null) {
    try {
      if (value === null) storage()?.removeItem(key);
      else storage()?.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore: the app still works for the current page view.
    }
    listeners.forEach((listener) => listener());
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    window.addEventListener("storage", listener);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", listener);
    };
  }

  return { get, set, subscribe };
}
