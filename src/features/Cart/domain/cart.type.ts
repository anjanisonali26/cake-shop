import type { Cart } from "./models/cart.model";

export namespace CartRequest {
  export type createCart = {
    variantId: string;
    quantity: number;
    cakeWording?: string;
    greetingWording?: string;
  };
  export type addCartLine = createCart & { cartId: string };
  export type updateCartLine = {
    cartId: string;
    lineId: string;
    quantity?: number;
    cakeWording?: string;
    greetingWording?: string;
  };
  export type removeCartLine = { cartId: string; lineId: string };
}

// The API wraps the cart differently per endpoint; use cases unwrap it.
export namespace CartResponse {
  export type getCart = { cart: Cart | null };
  export type updateCartLine = { cartLinesUpdate: { cart: Cart } };
}
