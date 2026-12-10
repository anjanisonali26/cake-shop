export namespace CheckoutRequest {
  export type checkout = {
    cartId: string;
    phone: string;
    /** YYYY-MM-DD */
    deliveryDate: string;
    deliveryTime: string;
  };
}

export namespace CheckoutResponse {
  export type checkout = { message: string };
}
