"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

import type { ProductVariant } from "@features/Product/domain/models/product.model";

type VariantPickerProps = {
  label: string;
  variants: ProductVariant[];
  selected: string | undefined;
  onSelect: (id: string) => void;
};

/** Size boxes with a frame that glides to the selected one. */
export function VariantPicker({ label, variants, selected, onSelect }: VariantPickerProps) {
  const grid = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLSpanElement>(null);

  function place() {
    const target = grid.current?.querySelector<HTMLElement>("input:checked + span")?.parentElement;
    const marker = frame.current;
    if (!target || !marker) return;
    marker.style.width = `${target.offsetWidth}px`;
    marker.style.height = `${target.offsetHeight}px`;
    marker.style.transform = `translate(${target.offsetLeft}px, ${target.offsetTop}px)`;
  }

  useLayoutEffect(place, [selected, variants]);

  useEffect(() => {
    if (typeof ResizeObserver === "undefined" || !grid.current) return;
    const observer = new ResizeObserver(place);
    observer.observe(grid.current);
    return () => observer.disconnect();
  }, []);

  return (
    <fieldset className="mt-5 border-t pt-4">
      <legend className="float-left mb-3 w-full text-xs font-bold tracking-wider uppercase">{label}</legend>
      <div ref={grid} className="relative clear-left grid grid-cols-2 gap-2 sm:grid-cols-4">
        <span
          ref={frame}
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 border-2 border-primary bg-card shadow-sm transition-[transform,width,height] duration-300 ease-out motion-reduce:transition-none"
        />
        {variants.map((item) => (
          <label key={item.id} className="relative cursor-pointer">
            <input
              type="radio"
              name="variant"
              value={item.id}
              checked={item.id === selected}
              onChange={() => onSelect(item.id)}
              className="peer sr-only"
            />
            <span className="flex h-16 flex-col items-center justify-center border text-maroon transition-transform peer-focus-visible:ring-3 peer-focus-visible:ring-ring active:scale-95">
              <span className={`font-serif text-xl font-bold uppercase ${item.availableForSale ? "" : "line-through opacity-50"}`}>
                {item.title}
              </span>
              {/^\d+$/.test(item.title) && <span className="text-[0.65rem] text-muted-foreground">cm</span>}
              {!item.availableForSale && <span className="sr-only">(out of stock)</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
