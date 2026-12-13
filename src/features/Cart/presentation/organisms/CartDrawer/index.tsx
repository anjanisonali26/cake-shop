"use client";

import { useSession } from "@commons/core/Auth/infrastructure/auth.hook";
import { formatPrice, PRICE_NOTE } from "@commons/utils/formatPrice";
import { EmptyState } from "@commons-ui/molecules/EmptyState";
import { ErrorState } from "@commons-ui/molecules/ErrorState";
import { EmptyBox } from "@commons-ui/molecules/Illustrations/EmptyBox";
import { Button } from "@commons-ui/systems/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@commons-ui/systems/sheet";
import { Skeleton } from "@commons-ui/systems/skeleton";
import { useCart } from "@features/Cart/infrastructure/cart.hook";
import { CheckoutSteps } from "@features/Checkout/presentation/molecules/CheckoutSteps";
import { OrderSuccess } from "@features/Checkout/presentation/organisms/OrderSuccess";
import { DeliveryForm } from "@features/Checkout/presentation/organisms/DeliveryForm";
import { CartLineItem } from "../CartLineItem";
import { EditLineForm } from "../EditLineForm";

function CartList() {
  const { cart, status, loadError, isMutating, setOpen, setView, reload } = useCart();
  const lines = cart?.lines.nodes ?? [];
  const isGuest = !useSession();

  if (status === "loading") {
    return (
      <div role="status" aria-label="Loading your cart" className="grid gap-4 px-4">
        {[0, 1].map((item) => (
          <div key={item} className="flex gap-3">
            <Skeleton className="size-20" />
            <div className="grid flex-1 content-start gap-2">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-3 w-1/3" />
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (status === "error") {
    return <ErrorState title="Couldn't load your cart" description={loadError} onRetry={reload} />;
  }
  if (!cart || lines.length === 0) {
    return (
      <EmptyState art={<EmptyBox />} title="Your cart is empty" description="Pick a cake and it will show up here.">
        <Button className="cta px-6" onClick={() => setOpen(false)}>Keep browsing</Button>
      </EmptyState>
    );
  }
  return (
    <>
      <ul className="flex-1 overflow-y-auto px-4">
        {lines.map((line) => <CartLineItem key={line.id} line={line} />)}
      </ul>
      <div className="border-t p-4">
        <p className="mb-3 flex items-baseline justify-between">
          <span className="text-xs tracking-wider text-muted-foreground uppercase">Subtotal</span>
          <span className="font-serif text-lg font-bold text-maroon">{formatPrice(cart.cost.subtotalAmount)}</span>
        </p>
        <Button className="cta w-full" disabled={isMutating} onClick={() => setView({ name: "delivery" })}>
          Choose delivery time
        </Button>
        {isGuest && <p className="mt-2 text-center text-xs text-muted-foreground">Sign in is required at checkout.</p>}
      </div>
    </>
  );
}

export function CartDrawer() {
  const { cart, isOpen, setOpen, view, setView } = useCart();
  const editing = view.name === "edit" ? cart?.lines.nodes.find((line) => line.id === view.lineId) : undefined;
  const delivery = view.name === "delivery" && !!cart?.lines.nodes.length;
  const sub = editing || delivery;
  // Editing an item is a side trip, and an empty cart has no journey to show.
  const step = view.name === "success" ? 2 : editing || !cart?.lines.nodes.length ? null : delivery ? 1 : 0;

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="gap-0 bg-background data-[side=right]:w-full data-[side=right]:sm:max-w-sm">
        <SheetHeader>
          {view.name === "success" ? (
            <SheetTitle className="sr-only">Order confirmation</SheetTitle>
          ) : sub ? (
            <>
              <SheetTitle className="sr-only">{editing ? "Edit item" : "Delivery details"}</SheetTitle>
              <button
                type="button"
                className="self-start rounded-sm text-xs font-semibold tracking-wider uppercase outline-none focus-visible:ring-2 focus-visible:ring-ring"
                onClick={() => setView({ name: "list" })}
              >
                Back
              </button>
            </>
          ) : (
            <>
              <SheetTitle className="text-base font-bold uppercase">Cart</SheetTitle>
              <p className="font-serif text-xs text-muted-foreground italic">{PRICE_NOTE}</p>
            </>
          )}
        </SheetHeader>
        {step !== null && <CheckoutSteps step={step} />}
        {view.name === "success" ? (
          <OrderSuccess order={view.order} onClose={() => setOpen(false)} />
        ) : editing ? (
          <EditLineForm key={editing.id} line={editing} />
        ) : delivery ? (
          <DeliveryForm error={view.name === "delivery" ? view.error : undefined} />
        ) : (
          <CartList />
        )}
      </SheetContent>
    </Sheet>
  );
}
