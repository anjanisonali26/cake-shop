import { act, renderHook } from "@testing-library/react";
import { toast } from "sonner";

import { sessionStore } from "@commons/core/Auth/infrastructure/auth.session";
import { ApiError } from "@commons/services/http.service";
import { cartIdStore } from "@features/Cart/infrastructure/cart.storage";
import { useCheckout, type CheckoutOutcome } from "@features/Checkout/infrastructure/checkout.hook";
import { pendingCheckoutStore } from "@features/Checkout/infrastructure/checkout.storage";

const cartContext = { reset: jest.fn(), openDelivery: jest.fn(), openSuccess: jest.fn() };
const updateBuyerIdentity = jest.fn();
const checkout = jest.fn();

jest.mock("sonner", () => ({ toast: { success: jest.fn(), error: jest.fn() } }));
jest.mock("@features/Cart/infrastructure/cart.hook", () => ({ useCart: () => cartContext }));
jest.mock("@features/Cart/domain/cart.controller", () => ({
  CartController: jest.fn(() => ({ updateBuyerIdentity: (...args: unknown[]) => updateBuyerIdentity(...args) })),
}));
jest.mock("@features/Checkout/domain/checkout.controller", () => ({
  CheckoutController: jest.fn(() => ({ checkout: (...args: unknown[]) => checkout(...args) })),
}));

const details = { deliveryDate: "2030-05-02", deliveryTime: "3PM - 5PM", phone: "081234567890" };
const cart = { lines: { nodes: [] }, cost: { subtotalAmount: { amount: "600000", currencyCode: "IDR" } } };

const signIn = () => sessionStore.set({ accessToken: "token", expiresAt: "2999-01-01T00:00:00Z" });

async function submit() {
  const { result } = renderHook(() => useCheckout());
  let outcome: CheckoutOutcome | undefined;
  await act(async () => {
    outcome = await result.current.submit(details);
  });
  return outcome;
}

beforeEach(() => {
  sessionStore.set(null);
  pendingCheckoutStore.set(null);
  cartIdStore.set("cart-1");
  updateBuyerIdentity.mockResolvedValue(cart);
  checkout.mockResolvedValue({ message: "Checkout has successfully!" });
});

describe("useCheckout", () => {
  it("asks a guest to sign in and keeps the delivery details", async () => {
    await expect(submit()).resolves.toBe("login-required");
    expect(pendingCheckoutStore.get()).toEqual(details);
    expect(checkout).not.toHaveBeenCalled();
  });

  it("treats an expired session as a guest", async () => {
    sessionStore.set({ accessToken: "old", expiresAt: "2000-01-01T00:00:00Z" });
    await expect(submit()).resolves.toBe("login-required");
  });

  it("places the order, clears the cart and shows the confirmation", async () => {
    signIn();
    await expect(submit()).resolves.toBe("success");
    expect(checkout).toHaveBeenCalledWith({ cartId: "cart-1", ...details }, "token");
    expect(cartContext.reset).toHaveBeenCalled();
    expect(cartContext.openSuccess).toHaveBeenCalledWith(expect.objectContaining({ delivery: details }));
    expect(toast.success).toHaveBeenCalled();
    expect(pendingCheckoutStore.get()).toBeNull();
  });

  it("keeps the cart and shows the error when checkout fails", async () => {
    signIn();
    checkout.mockRejectedValue(new ApiError("Try later", 500));
    await expect(submit()).resolves.toBe("failed");
    expect(cartContext.openDelivery).toHaveBeenCalledWith("Try later");
    expect(cartContext.reset).not.toHaveBeenCalled();
    expect(pendingCheckoutStore.get()).toEqual(details);
  });

  it("signs out when the API rejects the token", async () => {
    signIn();
    checkout.mockRejectedValue(new ApiError("Not authenticated", 401));
    await expect(submit()).resolves.toBe("login-required");
    expect(sessionStore.get()).toBeNull();
  });
});
