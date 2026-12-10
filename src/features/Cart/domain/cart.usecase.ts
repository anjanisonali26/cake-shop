import type { CartRepository } from "./cart.repository";
import type { CartRequest } from "./cart.type";

export class CreateCartUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  execute(payload: CartRequest.createCart, token?: string) {
    return this.cartRepository.createCart(payload, token);
  }
}

export class AddCartLineUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  execute(payload: CartRequest.addCartLine) {
    return this.cartRepository.addCartLine(payload);
  }
}

export class GetCartUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  /** Resolves to null when the cart no longer exists. */
  async execute(cartId: string) {
    const response = await this.cartRepository.getCart(cartId);
    return response.cart;
  }
}

export class UpdateCartLineUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(payload: CartRequest.updateCartLine) {
    const response = await this.cartRepository.updateCartLine(payload);
    return response.cartLinesUpdate.cart;
  }
}

export class RemoveCartLineUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  execute(payload: CartRequest.removeCartLine) {
    return this.cartRepository.removeCartLine(payload);
  }
}

export class UpdateBuyerIdentityUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  execute(cartId: string, token: string) {
    return this.cartRepository.updateBuyerIdentity(cartId, token);
  }
}
