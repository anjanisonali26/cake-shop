// Plain types, not classes: these values cross the server/client boundary and
// the "use cache" boundary, which only accept serialisable data.
import type { Money, ShopImage } from "@commons/types/shop.type";

export type ProductSummary = {
  id: string;
  title: string;
  handle: string;
  bestseller?: unknown;
  seasonal?: unknown;
  priceRange: { maxVariantPrice: Money };
  media: { nodes: { id: string; previewImage: ShopImage }[] };
};

export type ProductVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  selectedOptions: { name: string; value: string }[];
  price: Money;
};

export type Product = {
  id: string;
  title: string;
  description: string;
  variants: { nodes: ProductVariant[] };
  options: { name: string; optionValues: { id: string; name: string }[] }[];
  images: { nodes: ShopImage[] };
};
