// Server-side counterpart of a *.hook.ts file. Results are cached on the server
// so page views don't hit the API's rate limit.
import { cacheLife } from "next/cache";

import { ProductController } from "@features/Product/domain/product.controller";

const productController = new ProductController();

export async function getProducts(limit?: number) {
  "use cache";
  cacheLife("minutes");
  return productController.getAllProducts(limit);
}

export async function getProduct(handle: string) {
  "use cache";
  cacheLife("minutes");
  return productController.getDetailProduct(handle);
}
