import { CakeSliceIcon } from "lucide-react";

import { EmptyState } from "@commons-ui/molecules/EmptyState";
import { Carousel } from "@commons-ui/molecules/Carousel";
import { ErrorState } from "@commons-ui/molecules/ErrorState";
import { getProducts } from "@features/Product/infrastructure/product.query";
import { ProductCard } from "../molecules/ProductCard";
import { ShopCatalog } from "./ShopCatalog";

/** Fetches on the server and covers the error and empty cases. */
export async function ProductList({ limit, variant }: { limit?: number; variant?: "grid" | "carousel" }) {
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
  if (variant === "carousel") {
    return (
      <Carousel label="Signature cakes">
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </Carousel>
    );
  }
  return <ShopCatalog products={products} />;
}
