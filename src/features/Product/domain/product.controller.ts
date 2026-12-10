import { HttpService } from "@commons/services/http.service";
import { ProductRepositoryImpl } from "@features/Product/infrastructure/product.repository.impl";
import {
  GetAllProductsUseCase,
  GetDetailProductUseCase,
} from "./product.usecase";

export class ProductController {
  private readonly getAllProductsUseCase: GetAllProductsUseCase;
  private readonly getDetailProductUseCase: GetDetailProductUseCase;

  constructor() {
    const repository = new ProductRepositoryImpl(new HttpService());
    this.getAllProductsUseCase = new GetAllProductsUseCase(repository);
    this.getDetailProductUseCase = new GetDetailProductUseCase(repository);
  }

  getAllProducts(limit?: number) {
    return this.getAllProductsUseCase.execute(limit);
  }

  getDetailProduct(handle: string) {
    return this.getDetailProductUseCase.execute(handle);
  }
}
