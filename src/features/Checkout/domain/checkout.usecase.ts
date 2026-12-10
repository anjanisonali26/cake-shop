import type { CheckoutRepository } from "./checkout.repository";
import type { CheckoutRequest } from "./checkout.type";

export class CheckoutUseCase {
  constructor(private readonly checkoutRepository: CheckoutRepository) {}

  execute(payload: CheckoutRequest.checkout, token: string) {
    return this.checkoutRepository.checkout(payload, token);
  }
}
