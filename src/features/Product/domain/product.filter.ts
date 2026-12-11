import type { ProductSummary } from "./models/product.model";
import { getBadge } from "./product.badge";

export const SHOP_FILTERS = ["All", "Best seller", "Seasonal"] as const;
export type ShopFilter = (typeof SHOP_FILTERS)[number];

export function filterProducts(products: ProductSummary[], filter: ShopFilter) {
  return filter === "All" ? products : products.filter((product) => getBadge(product) === filter);
}
