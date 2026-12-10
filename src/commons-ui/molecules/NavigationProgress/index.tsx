"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { progress } from "@commons/utils/progress";

/** The thin loading line at the top of the screen. */
export function NavigationProgress() {
  const pathname = usePathname();
  const [value, setValue] = useState(0); // 0 means hidden

  useEffect(() => {
    let ticking: ReturnType<typeof setInterval> | undefined;
    let hiding: ReturnType<typeof setTimeout> | undefined;
    let running = false;

    const unsubscribe = progress.subscribe((busy) => {
      if (busy === running) return;
      running = busy;
      clearInterval(ticking);
      clearTimeout(hiding);
      if (busy) {
        setValue(12);
        ticking = setInterval(() => setValue((current) => Math.min(90, current + 8)), 200);
      } else {
        setValue(100);
        hiding = setTimeout(() => setValue(0), 300);
      }
    });
    window.addEventListener("app:navigation-start", progress.startNavigation);

    return () => {
      unsubscribe();
      window.removeEventListener("app:navigation-start", progress.startNavigation);
      clearInterval(ticking);
      clearTimeout(hiding);
    };
  }, []);

  // The new page is showing, so the navigation is over.
  useEffect(() => {
    progress.endNavigation();
  }, [pathname]);

  if (value === 0) return null;

  return (
    <div
      role="progressbar"
      aria-label="Loading"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]"
    >
      <div className="h-full rounded-r-full bg-progress shadow-sm transition-[width] duration-200 ease-out" style={{ width: `${value}%` }} />
    </div>
  );
}
