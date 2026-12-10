import type { CheckoutRequest, CheckoutResponse } from "./checkout.type";

export abstract class CheckoutRepository {
  abstract checkout(
    payload: CheckoutRequest.checkout,
    token: string,
  ): Promise<CheckoutResponse.checkout>;
}
