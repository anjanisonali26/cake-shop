// Next.js calls this when an App Router navigation starts. An event keeps this
// file independent of the app's bundle; <NavigationProgress> listens for it.
export function onRouterTransitionStart(url: string) {
  // Hash and query changes on the same page load nothing.
  if (new URL(url, window.location.href).pathname === window.location.pathname) return;
  window.dispatchEvent(new Event("app:navigation-start"));
}
