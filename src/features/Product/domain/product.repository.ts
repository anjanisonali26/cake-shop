import type { Product, ProductSummary } from "./models/product.model";

export abstract class ProductRepository {
  abstract getAllProducts(): Promise<ProductSummary[]>;
  /** Resolves to null when no product has this handle. */
  abstract getDetailProduct(handle: string): Promise<Product | null>;
}
