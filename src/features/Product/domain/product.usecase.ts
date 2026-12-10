import type { ProductRepository } from "./product.repository";

export class GetAllProductsUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(limit?: number) {
    const products = await this.productRepository.getAllProducts();
    return limit === undefined ? products : products.slice(0, limit);
  }
}

export class GetDetailProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  execute(handle: string) {
    return this.productRepository.getDetailProduct(handle);
  }
}
