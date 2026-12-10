"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";

import { clearSession } from "@commons/core/Auth/infrastructure/auth.hook";
import { getSession } from "@commons/core/Auth/infrastructure/auth.session";
import { ApiError } from "@commons/services/http.service";
import { errorMessage } from "@commons/utils/errorMessage";
import { CartController } from "@features/Cart/domain/cart.controller";
import { useCart } from "@features/Cart/infrastructure/cart.hook";
import { cartIdStore } from "@features/Cart/infrastructure/cart.storage";
import { CheckoutController } from "@features/Checkout/domain/checkout.controller";
import { toOrderSummary } from "@features/Checkout/domain/checkout.order";
import type { DeliveryDetails } from "@features/Checkout/domain/checkout.validation";
import { pendingCheckoutStore } from "./checkout.storage";

const cartController = new CartController();
const checkoutController = new CheckoutController();

export type CheckoutOutcome = "success" | "login-required" | "failed";

export function useCheckout() {
  const { reset, openDelivery, openSuccess } = useCart();
  const [isSubmitting, setSubmitting] = useState(false);
  const inFlight = useRef(false);

  async function submit(details: DeliveryDetails): Promise<CheckoutOutcome> {
    if (inFlight.current) return "failed";

    const token = getSession()?.accessToken;
    if (!token) {
      pendingCheckoutStore.set(details);
      return "login-required";
    }
    const cartId = cartIdStore.get();
    if (!cartId) {
      toast.error("Your cart is empty.");
      return "failed";
    }

    inFlight.current = true;
    setSubmitting(true);
    try {
      const cart = await cartController.updateBuyerIdentity(cartId, token);
      const { message } = await checkoutController.checkout(
        { cartId, ...details },
        token,
      );
      pendingCheckoutStore.set(null);
      reset();
      openSuccess(toOrderSummary(cart, details));
      toast.success("Order placed!", { description: message });
      return "success";
    } catch (error) {
      pendingCheckoutStore.set(details);
      if (error instanceof ApiError && error.status === 401) {
        clearSession();
        toast.error("Your session has expired. Please sign in again.");
        return "login-required";
      }
      // Shown in the delivery form, which keeps what the customer typed.
      openDelivery(errorMessage(error));
      return "failed";
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  }

  return { submit, isSubmitting };
}
