import { HttpService } from "@commons/services/http.service";
import { CartRepositoryImpl } from "@features/Cart/infrastructure/cart.repository.impl";
import type { CartRequest } from "./cart.type";
import {
  AddCartLineUseCase,
  CreateCartUseCase,
  GetCartUseCase,
  RemoveCartLineUseCase,
  UpdateBuyerIdentityUseCase,
  UpdateCartLineUseCase,
} from "./cart.usecase";

export class CartController {
  private readonly createCartUseCase: CreateCartUseCase;
  private readonly addCartLineUseCase: AddCartLineUseCase;
  private readonly getCartUseCase: GetCartUseCase;
  private readonly updateCartLineUseCase: UpdateCartLineUseCase;
  private readonly removeCartLineUseCase: RemoveCartLineUseCase;
  private readonly updateBuyerIdentityUseCase: UpdateBuyerIdentityUseCase;

  constructor() {
    const repository = new CartRepositoryImpl(new HttpService());
    this.createCartUseCase = new CreateCartUseCase(repository);
    this.addCartLineUseCase = new AddCartLineUseCase(repository);
    this.getCartUseCase = new GetCartUseCase(repository);
    this.updateCartLineUseCase = new UpdateCartLineUseCase(repository);
    this.removeCartLineUseCase = new RemoveCartLineUseCase(repository);
    this.updateBuyerIdentityUseCase = new UpdateBuyerIdentityUseCase(repository);
  }

  createCart(payload: CartRequest.createCart, token?: string) {
    return this.createCartUseCase.execute(payload, token);
  }

  addCartLine(payload: CartRequest.addCartLine) {
    return this.addCartLineUseCase.execute(payload);
  }

  getCart(cartId: string) {
    return this.getCartUseCase.execute(cartId);
  }

  updateCartLine(payload: CartRequest.updateCartLine) {
    return this.updateCartLineUseCase.execute(payload);
  }

  removeCartLine(payload: CartRequest.removeCartLine) {
    return this.removeCartLineUseCase.execute(payload);
  }

  updateBuyerIdentity(cartId: string, token: string) {
    return this.updateBuyerIdentityUseCase.execute(cartId, token);
  }
}
