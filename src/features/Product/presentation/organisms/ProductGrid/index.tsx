import { Skeleton } from "@commons-ui/systems/skeleton";
import type { ProductSummary } from "@features/Product/domain/models/product.model";
import { ProductCard } from "../../molecules/ProductCard";

// "rail" is the swipeable row the design uses for the home page on mobile.
const LAYOUT = {
  grid: { list: "grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4", item: "" },
  rail: {
    list: "flex snap-x gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:overflow-visible",
    item: "w-[72%] shrink-0 snap-start sm:w-[45%] md:w-auto",
  },
};

type Variant = keyof typeof LAYOUT;

export function ProductGrid({ products, variant = "grid" }: { products: ProductSummary[]; variant?: Variant }) {
  return (
    <ul className={LAYOUT[variant].list}>
      {products.map((product, index) => (
        <li
          key={product.id}
          className={`animate-in fill-mode-both duration-500 fade-in slide-in-from-bottom-4 motion-reduce:animate-none ${LAYOUT[variant].item}`}
          style={{ animationDelay: `${Math.min(index, 7) * 80}ms` }}
        >
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}

export function ProductGridSkeleton({ variant = "grid" }: { variant?: Variant }) {
  return (
    <div role="status" aria-label="Loading cakes" className={LAYOUT[variant].list}>
      {[0, 1, 2, 3].map((item) => (
        <div key={item} className={LAYOUT[variant].item}>
          <Skeleton className="aspect-4/5" />
          <Skeleton className="mt-3 h-4 w-3/4" />
        </div>
      ))}
    </div>
  );
}
