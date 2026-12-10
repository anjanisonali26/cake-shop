import type { Cart } from "@features/Cart/domain/models/cart.model";
import type { DeliveryDetails } from "./checkout.validation";

/** What was just ordered, kept for the confirmation after the cart is cleared. */
export type OrderSummary = {
  lines: Cart["lines"]["nodes"];
  subtotal: Cart["cost"]["subtotalAmount"];
  delivery: DeliveryDetails;
};

export function toOrderSummary(cart: Cart, delivery: DeliveryDetails): OrderSummary {
  return { lines: cart.lines.nodes, subtotal: cart.cost.subtotalAmount, delivery };
}
