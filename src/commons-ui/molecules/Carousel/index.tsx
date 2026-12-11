"use client";

import { Children, isValidElement, useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";


type CarouselProps = {
  label: string;
  children: React.ReactNode;
  /** Time between automatic moves */
  interval?: number;
};

const SLIDE: KeyframeAnimationOptions = { duration: 700, easing: "cubic-bezier(0.45, 0, 0.2, 1)", fill: "forwards" };

// See-through arrows over the photos. They appear on hover or keyboard focus,
// and stay visible on touch screens, which have no hover.
const ARROW =
  "absolute top-[calc(50%-1.25rem)] z-10 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/45 text-foreground opacity-0 shadow-sm backdrop-blur-sm outline-none transition duration-300 group-hover/carousel:opacity-100 group-focus-within/carousel:opacity-100 hover:bg-white/75 focus-visible:ring-3 focus-visible:ring-ring [@media(hover:none)]:opacity-100";

const prefersStill = () => !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * An endless row that moves left on its own. It rotates the real items instead
 * of cloning them, and waits while the customer is pointing at or tabbing
 * through it.
 */
export function Carousel({ label, children, interval = 4000 }: CarouselProps) {
  const slides = Children.toArray(children).filter(isValidElement);
  const count = slides.length;
  const [offset, setOffset] = useState(0);
  const [engaged, setEngaged] = useState(false);
  const track = useRef<HTMLUListElement>(null);
  const moving = useRef(false);
  const swipeStart = useRef<number | null>(null);
  const swiped = useRef(false);

  const move = useCallback(
    async (direction: 1 | -1) => {
      const list = track.current;
      if (!list || count < 2 || moving.current) return;
      const rotate = () => setOffset((current) => (current + direction + count) % count);
      const [first, second] = list.children as HTMLCollectionOf<HTMLElement>;
      const step = second.offsetLeft - first.offsetLeft;
      if (!list.animate || prefersStill()) return rotate();

      moving.current = true;
      // Going back, the last item is brought to the front before sliding in.
      if (direction === -1) flushSync(rotate);
      const slide = list.animate(
        [{ transform: `translateX(${direction === 1 ? 0 : -step}px)` }, { transform: `translateX(${direction === 1 ? -step : 0}px)` }],
        SLIDE,
      );
      await slide.finished.catch(() => {});
      if (direction === 1) flushSync(rotate);
      slide.cancel();
      moving.current = false;
    },
    [count],
  );

  useEffect(() => {
    if (engaged || prefersStill()) return;
    const timer = setInterval(() => {
      if (!document.hidden) void move(1);
    }, interval);
    return () => clearInterval(timer);
  }, [engaged, interval, move]);

  const ordered = slides.map((_, index) => slides[(index + offset) % count]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className="group/carousel relative"
      onPointerEnter={(event) => event.pointerType === "mouse" && setEngaged(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setEngaged(false)}
    >
      <div
        className="touch-pan-y overflow-clip"
        // Dragging a link or photo would otherwise take over the swipe.
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          if (swiped.current) event.preventDefault(); // a swipe is not a click
          swiped.current = false;
        }}
        onPointerDown={(event) => {
          swiped.current = false;
          swipeStart.current = event.clientX;
        }}
        onPointerUp={(event) => {
          const distance = event.clientX - (swipeStart.current ?? event.clientX);
          swipeStart.current = null;
          if (Math.abs(distance) > 40) {
            swiped.current = true;
            void move(distance < 0 ? 1 : -1);
          }
        }}
      >
        <ul ref={track} className="flex gap-3">
          {ordered.map((slide) => (
            <li
              key={slide.key}
              className="w-[72%] shrink-0 sm:w-[45%] md:w-[calc((100%-1.5rem)/3)]"
              onFocus={(event) => {
                // Bring a card that is tabbed to into view.
                const item = event.currentTarget;
                const box = item.parentElement?.parentElement?.getBoundingClientRect();
                if (box && item.getBoundingClientRect().right > box.right + 1) void move(1);
              }}
            >
              {slide}
            </li>
          ))}
        </ul>
      </div>
      <button type="button" aria-label="Previous cake" className={`${ARROW} left-2`} onClick={() => move(-1)}>
        <ChevronLeftIcon aria-hidden className="size-5" />
      </button>
      <button type="button" aria-label="Next cake" className={`${ARROW} right-2`} onClick={() => move(1)}>
        <ChevronRightIcon aria-hidden className="size-5" />
      </button>
    </section>
  );
}
