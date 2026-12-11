/** Sends a copy of the photo from `from` to the cart button in the header. */
export async function flyToCart(from: Element | null, imageUrl: string) {
  const target = document.querySelector("[data-cart-target]");
  if (!from || !target || !imageUrl) return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

  const start = from.getBoundingClientRect();
  const end = target.getBoundingClientRect();
  const size = Math.min(start.width, start.height, 160) || 64;
  const x = start.left + start.width / 2 - size / 2;
  const y = start.top + start.height / 2 - size / 2;
  const dx = end.left + end.width / 2 - size / 2 - x;
  const dy = end.top + end.height / 2 - size / 2 - y;

  const flyer = document.createElement("img");
  flyer.src = imageUrl;
  flyer.alt = "";
  flyer.dataset.flyer = "";
  Object.assign(flyer.style, {
    position: "fixed", left: `${x}px`, top: `${y}px`, width: `${size}px`, height: `${size}px`,
    objectFit: "cover", borderRadius: "9999px", zIndex: "70", pointerEvents: "none",
    boxShadow: "0 12px 32px rgb(0 0 0 / 0.25)",
  });
  document.body.append(flyer);

  try {
    await flyer.animate?.(
      [
        { transform: "translate(0, 0) scale(1)", opacity: 1 },
        // Rising above the straight path gives the flight an arc.
        { transform: `translate(${dx * 0.4}px, ${dy * 0.4 - 90}px) scale(0.7)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.12)`, opacity: 0.4 },
      ],
      { duration: 750, easing: "cubic-bezier(0.45, 0, 0.25, 1)", fill: "forwards" },
    ).finished;
  } catch {
    // The animation was cancelled, for example by leaving the page.
  } finally {
    flyer.remove();
  }
}
