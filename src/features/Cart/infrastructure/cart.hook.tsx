"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { getSession } from "@commons/core/Auth/infrastructure/auth.session";
import { errorMessage } from "@commons/utils/errorMessage";
import { CartController } from "@features/Cart/domain/cart.controller";
import type { CartRequest } from "@features/Cart/domain/cart.type";
import type { Cart } from "@features/Cart/domain/models/cart.model";
import type { OrderSummary } from "@features/Checkout/domain/checkout.order";
import { cartIdStore } from "./cart.storage";

const cartController = new CartController();

/** Which step of the cart drawer is showing */
export type CartView = { name: "list" } | { name: "edit"; lineId: string } | { name: "delivery"; error?: string } | { name: "success"; order: OrderSummary };

type CartContextValue = {
  cart: Cart | null;
  status: "loading" | "ready" | "error";
  loadError: string;
  isMutating: boolean;
  isOpen: boolean;
  /** Opening or closing always starts again from the list. */
  setOpen: (open: boolean) => void;
  view: CartView;
  setView: (view: CartView) => void;
  openDelivery: (error?: string) => void;
  openSuccess: (order: OrderSummary) => void;
  reload: () => Promise<void>;
  addItem: (item: CartRequest.createCart) => Promise<void>;
  updateLine: (
    change: Omit<CartRequest.updateCartLine, "cartId">,
  ) => Promise<void>;
  removeLine: (lineId: string) => Promise<void>;
  reset: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [status, setStatus] = useState<CartContextValue["status"]>("loading");
  const [loadError, setLoadError] = useState("");
  const [pending, setPending] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<CartView>({ name: "list" });
  // Cart changes run one at a time so responses can't arrive out of order.
  const queue = useRef<Promise<unknown>>(Promise.resolve());

  const save = useCallback((next: Cart | null) => {
    cartIdStore.set(next?.id ?? null);
    setCart(next);
    setStatus("ready");
  }, []);

  const fetchCart = useCallback(() => {
    const cartId = cartIdStore.get();
    const request = cartId
      ? cartController.getCart(cartId)
      : Promise.resolve(null);
    return request.then(save, (error: unknown) => {
      setLoadError(errorMessage(error));
      setStatus("error");
    });
  }, [save]);

  useEffect(() => {
    void fetchCart();
  }, [fetchCart]);

  const reload = useCallback(() => {
    setStatus("loading");
    return fetchCart();
  }, [fetchCart]);

  const mutate = useCallback(
    (change: () => Promise<Cart>) => {
      setPending((count) => count + 1);
      const result = queue.current
        .catch(() => {})
        .then(change)
        .then(save)
        .finally(() => setPending((count) => count - 1));
      queue.current = result;
      return result;
    },
    [save],
  );

  const requireCartId = () => {
    const cartId = cartIdStore.get();
    if (!cartId) throw new Error("There is no cart to change.");
    return cartId;
  };

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      status,
      loadError,
      isMutating: pending > 0,
      isOpen,
      view,
      setView,
      setOpen: (open) => {
        if (open) setView({ name: "list" });
        setIsOpen(open);
      },
      openDelivery: (error) => {
        setView({ name: "delivery", error });
        setIsOpen(true);
      },
      openSuccess: (order) => {
        setView({ name: "success", order });
        setIsOpen(true);
      },
      reload,
      reset: () => save(null),
      addItem: (item) =>
        mutate(() => {
          const cartId = cartIdStore.get();
          // If the stored cart has expired, the API answers with a new one.
          return cartId
            ? cartController.addCartLine({ ...item, cartId })
            : cartController.createCart(item, getSession()?.accessToken);
        }),
      updateLine: (change) =>
        mutate(() =>
          cartController.updateCartLine({
            ...change,
            cartId: requireCartId(),
          }),
        ),
      removeLine: (lineId) =>
        mutate(() =>
          cartController.removeCartLine({ cartId: requireCartId(), lineId }),
        ),
    }),
    [cart, status, loadError, pending, isOpen, view, reload, save, mutate],
  );

  return <CartContext value={value}>{children}</CartContext>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <CartProvider>.");
  return context;
}
