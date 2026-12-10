import type { HttpService } from "@commons/services/http.service";
import type {
  Product,
  ProductSummary,
} from "@features/Product/domain/models/product.model";
import type { ProductRepository } from "@features/Product/domain/product.repository";

export class ProductRepositoryImpl implements ProductRepository {
  constructor(private readonly http: HttpService) {}

  getAllProducts() {
    return this.http.get<ProductSummary[]>("/all-products");
  }

  getDetailProduct(handle: string) {
    return this.http.get<Product | null>(
      `/product/${encodeURIComponent(handle)}`,
    );
  }
}
