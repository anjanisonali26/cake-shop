/** A short side-to-side shake that says "that didn't work". */
export function shake(element: HTMLElement) {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  const offsets = [0, -10, 8, -6, 4, -2, 0];
  element.animate?.(offsets.map((x) => ({ transform: `translateX(${x}px)` })), { duration: 450, easing: "ease-out" });
}
