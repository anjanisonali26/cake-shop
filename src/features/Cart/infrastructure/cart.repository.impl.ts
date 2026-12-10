import type { HttpService } from "@commons/services/http.service";
import type { CartRepository } from "@features/Cart/domain/cart.repository";
import type {
  CartRequest,
  CartResponse,
} from "@features/Cart/domain/cart.type";
import type { Cart } from "@features/Cart/domain/models/cart.model";

export class CartRepositoryImpl implements CartRepository {
  constructor(private readonly http: HttpService) {}

  createCart(payload: CartRequest.createCart, token?: string) {
    return this.http.post<Cart>("/createCart", payload, { token });
  }

  addCartLine(payload: CartRequest.addCartLine) {
    return this.http.post<Cart>("/cart-line-add", payload);
  }

  getCart(cartId: string) {
    return this.http.post<CartResponse.getCart>("/get-cart", { cartId });
  }

  updateCartLine(payload: CartRequest.updateCartLine) {
    return this.http.post<CartResponse.updateCartLine>(
      "/update-cart-line",
      payload,
    );
  }

  removeCartLine({ cartId, lineId }: CartRequest.removeCartLine) {
    // The API names this field `lineIds` but takes a single id.
    return this.http.post<Cart>("/remove-cart-item", {
      cartId,
      lineIds: lineId,
    });
  }

  updateBuyerIdentity(cartId: string, token: string) {
    return this.http.post<Cart>(
      "/update-cart-buyer-identity",
      { cartId },
      { token },
    );
  }
}
