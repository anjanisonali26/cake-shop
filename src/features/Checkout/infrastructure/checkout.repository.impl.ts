import type { HttpService } from "@commons/services/http.service";
import type { CheckoutRepository } from "@features/Checkout/domain/checkout.repository";
import type {
  CheckoutRequest,
  CheckoutResponse,
} from "@features/Checkout/domain/checkout.type";

export class CheckoutRepositoryImpl implements CheckoutRepository {
  constructor(private readonly http: HttpService) {}

  checkout(payload: CheckoutRequest.checkout, token: string) {
    return this.http.post<CheckoutResponse.checkout>("/checkout", payload, {
      token,
    });
  }
}
