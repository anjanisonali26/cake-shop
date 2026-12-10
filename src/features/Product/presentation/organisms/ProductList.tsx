import { CakeSliceIcon } from "lucide-react";

import { EmptyState } from "@commons-ui/molecules/EmptyState";
import { ErrorState } from "@commons-ui/molecules/ErrorState";
import { getProducts } from "@features/Product/infrastructure/product.query";
import { ProductGrid } from "./ProductGrid";

/** Fetches on the server and covers the error and empty cases. */
export async function ProductList({ limit, variant }: { limit?: number; variant?: "grid" | "rail" }) {
  const products = await getProducts(limit).catch(() => null);
  if (!products) return <ErrorState title="Couldn't load our cakes" />;
  if (products.length === 0) {
    return (
      <EmptyState
        icon={<CakeSliceIcon className="size-6" />}
        title="No cakes yet"
        description="We're baking the next batch. Please check back soon."
      />
    );
  }
  return <ProductGrid products={products} variant={variant} />;
}
