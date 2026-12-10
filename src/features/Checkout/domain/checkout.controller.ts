import { HttpService } from "@commons/services/http.service";
import { CheckoutRepositoryImpl } from "@features/Checkout/infrastructure/checkout.repository.impl";
import type { CheckoutRequest } from "./checkout.type";
import { CheckoutUseCase } from "./checkout.usecase";

export class CheckoutController {
  private readonly checkoutUseCase: CheckoutUseCase;

  constructor() {
    this.checkoutUseCase = new CheckoutUseCase(
      new CheckoutRepositoryImpl(new HttpService()),
    );
  }

  checkout(payload: CheckoutRequest.checkout, token: string) {
    return this.checkoutUseCase.execute(payload, token);
  }
}
