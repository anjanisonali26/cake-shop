"use client";

import { startTransition, useState, ViewTransition } from "react";
import { CakeSliceIcon } from "lucide-react";

import { EmptyState } from "@commons-ui/molecules/EmptyState";
import type { ProductSummary } from "@features/Product/domain/models/product.model";
import { filterProducts, SHOP_FILTERS, type ShopFilter } from "@features/Product/domain/product.filter";
import { ProductCard } from "../molecules/ProductCard";
import { GRID } from "./ProductGrid";

/** The shop grid with filters. Cards glide to their new places when filtering. */
export function ShopCatalog({ products }: { products: ProductSummary[] }) {
  const [filter, setFilter] = useState<ShopFilter>("All");
  const shown = filterProducts(products, filter);

  return (
    <>
      <div role="group" aria-label="Filter cakes" className="relative mb-6 grid w-full grid-cols-3 border-b sm:w-96">
        {SHOP_FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === filter}
            // A transition is what lets <ViewTransition> animate the change.
            onClick={() => startTransition(() => setFilter(item))}
            className="py-2 text-[0.7rem] font-bold tracking-wider text-muted-foreground uppercase outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring aria-pressed:text-primary"
          >
            {item}
          </button>
        ))}
        <span
          aria-hidden
          className="absolute -bottom-px left-0 h-0.5 w-1/3 bg-primary transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(${SHOP_FILTERS.indexOf(filter) * 100}%)` }}
        />
      </div>

      <p role="status" className="sr-only">{shown.length} cakes shown</p>

      {shown.length === 0 ? (
        <EmptyState icon={<CakeSliceIcon className="size-6" />} title="Nothing here yet" description="No cakes match this filter right now." />
      ) : (
        <ul className={GRID}>
          {shown.map((product) => (
            <ViewTransition key={product.id}>
              <li className="reveal-card">
                <ProductCard product={product} />
              </li>
            </ViewTransition>
          ))}
        </ul>
      )}
    </>
  );
}
