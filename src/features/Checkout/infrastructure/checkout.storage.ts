import { createStore } from "@commons/utils/storage";
import type { DeliveryDetails } from "@features/Checkout/domain/checkout.validation";

/** Delivery details kept while the customer goes off to sign in. */
export const pendingCheckoutStore = createStore<DeliveryDetails>(
  "cake-shop.pending-checkout",
  "session",
);
