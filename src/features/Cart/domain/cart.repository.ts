import type { CartRequest, CartResponse } from "./cart.type";
import type { Cart } from "./models/cart.model";

export abstract class CartRepository {
  abstract createCart(
    payload: CartRequest.createCart,
    token?: string,
  ): Promise<Cart>;
  abstract addCartLine(payload: CartRequest.addCartLine): Promise<Cart>;
  abstract getCart(cartId: string): Promise<CartResponse.getCart>;
  abstract updateCartLine(
    payload: CartRequest.updateCartLine,
  ): Promise<CartResponse.updateCartLine>;
  abstract removeCartLine(payload: CartRequest.removeCartLine): Promise<Cart>;
  abstract updateBuyerIdentity(cartId: string, token: string): Promise<Cart>;
}
