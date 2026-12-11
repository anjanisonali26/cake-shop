"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";

import { SkeletonImage } from "@commons-ui/molecules/SkeletonImage";
import { errorMessage } from "@commons/utils/errorMessage";
import { formatPrice } from "@commons/utils/formatPrice";
import { getMessages } from "@features/Cart/domain/cart.utils";
import type { CartLine } from "@features/Cart/domain/models/cart.model";
import { useCart } from "@features/Cart/infrastructure/cart.hook";

const ACTION = "rounded-sm text-[0.65rem] font-bold tracking-wider uppercase underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";

function describe(line: CartLine) {
  const { title } = line.merchandise;
  const size = title === "Default Title" ? "" : /^\d+$/.test(title) ? `${title}cm` : title;
  const { cakeWording, greetingWording } = getMessages(line);
  const extras = [cakeWording && "cake wording", greetingWording && "greeting card"].filter(Boolean);
  return [size, extras.length ? `with ${extras.join(" & ")}` : ""].filter(Boolean).join(" ");
}

export function CartLineItem({ line }: { line: CartLine }) {
  const { removeLine, setView } = useCart();
  const [removing, setRemoving] = useState(false);
  const row = useRef<HTMLLIElement>(null);
  const { merchandise } = line;
  const name = merchandise.product.title;

  async function remove() {
    setRemoving(true);
    // Collapse the row straight away; it is restored if the request fails.
    const element = row.current;
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const collapse = still
      ? undefined
      : element?.animate?.(
          [
            { height: `${element.offsetHeight}px`, opacity: 1 },
            { height: "0px", opacity: 0, paddingTop: 0, paddingBottom: 0, transform: "translateX(40%)" },
          ],
          { duration: 300, easing: "ease-in", fill: "forwards" },
        );
    try {
      await collapse?.finished;
      await removeLine(line.id);
      toast.success(`${name} removed`);
    } catch (error) {
      collapse?.cancel();
      toast.error(errorMessage(error));
      setRemoving(false);
    }
  }

  return (
    <li ref={row} className="flex overflow-hidden animate-in gap-3 border-b py-3 fade-in slide-in-from-right-4 aria-busy:opacity-50" aria-busy={removing}>
      <div className="relative size-20 shrink-0 overflow-hidden bg-muted">
        {merchandise.image && <SkeletonImage src={merchandise.image.url} alt="" sizes="80px" className="object-cover" />}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-between gap-2">
          <h3 className="text-xs font-bold uppercase">{name}</h3>
          <p className="font-serif text-sm font-bold text-maroon">{formatPrice(merchandise.price)}</p>
        </div>
        <p className="text-xs text-muted-foreground">{describe(line)}</p>
        {!merchandise.availableForSale && (
          <p className="text-xs text-destructive">Out of stock. Remove it to check out.</p>
        )}
        <div className="mt-auto flex items-center justify-between">
          <p className="text-xs font-semibold">{line.quantity}x</p>
          <div className="flex gap-4">
            <button type="button" className={ACTION} aria-label={`Edit ${name}`} onClick={() => setView({ name: "edit", lineId: line.id })}>
              Edit
            </button>
            <button type="button" className={ACTION} aria-label={`Remove ${name}`} disabled={removing} onClick={remove}>
              Remove
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}
