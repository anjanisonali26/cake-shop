// Tracks whether anything is loading: a page navigation or a browser API call.
type Listener = (busy: boolean) => void;

const listeners = new Set<Listener>();
let requests = 0;
let navigating = false;
let navigationTimeout: ReturnType<typeof setTimeout> | undefined;

const isBusy = () => navigating || requests > 0;
const emit = () => listeners.forEach((listener) => listener(isBusy()));

export const progress = {
  /** Call the returned function when the request settles. */
  startRequest() {
    requests++;
    emit();
    return () => {
      requests--;
      emit();
    };
  },
  startNavigation() {
    navigating = true;
    clearTimeout(navigationTimeout);
    // Never leave the bar running if a navigation is abandoned.
    navigationTimeout = setTimeout(() => progress.endNavigation(), 10_000);
    emit();
  },
  endNavigation() {
    if (!navigating) return;
    navigating = false;
    clearTimeout(navigationTimeout);
    emit();
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    if (isBusy()) listener(true);
    return () => {
      listeners.delete(listener);
    };
  },
};
