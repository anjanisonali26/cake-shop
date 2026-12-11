"use client";

import { format, parseISO } from "date-fns";
import { useRouter } from "next/navigation";

import { formatPrice, PRICE_NOTE } from "@commons/utils/formatPrice";
import { Button } from "@commons-ui/systems/button";
import { Celebration } from "../../molecules/Celebration";
import type { OrderSummary } from "@features/Checkout/domain/checkout.order";

export function OrderSuccess({ order, onClose }: { order: OrderSummary; onClose: () => void }) {
  const router = useRouter();

  function continueShopping() {
    onClose();
    router.push("/shop");
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 overflow-y-auto px-4">
        <div className="flex flex-col items-center py-4 text-center">
          <Celebration />
          <h3 className="mt-4 text-lg font-bold uppercase">Order placed</h3>
          <p className="mt-1 text-sm text-muted-foreground">Thank you! We&apos;ve received your order.</p>
        </div>

        <ul className="border-t">
          {order.lines.map((line) => {
            const { title, product, price } = line.merchandise;
            return (
              <li key={line.id} className="flex justify-between gap-3 border-b py-3">
                <div>
                  <p className="text-xs font-bold uppercase">{product.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {line.quantity}x{title === "Default Title" ? "" : ` · ${/^\d+$/.test(title) ? `${title}cm` : title}`}
                  </p>
                </div>
                <p className="font-serif text-sm font-bold text-maroon">
                  {formatPrice({ ...price, amount: String(Number(price.amount) * line.quantity) })}
                </p>
              </li>
            );
          })}
        </ul>
        <p className="flex items-baseline justify-between py-3">
          <span className="text-xs tracking-wider text-muted-foreground uppercase">Subtotal</span>
          <span className="font-serif text-lg font-bold text-maroon">{formatPrice(order.subtotal)}</span>
        </p>
        <p className="font-serif text-xs text-muted-foreground italic">{PRICE_NOTE}</p>

        <dl className="my-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 bg-card p-3 text-xs">
          <dt className="text-muted-foreground">Delivery date</dt>
          <dd className="text-right font-semibold">{format(parseISO(order.delivery.deliveryDate), "MMMM do, yyyy")}</dd>
          <dt className="text-muted-foreground">Delivery time</dt>
          <dd className="text-right font-semibold">{order.delivery.deliveryTime}</dd>
          <dt className="text-muted-foreground">Phone number</dt>
          <dd className="text-right font-semibold">{order.delivery.phone}</dd>
        </dl>
      </div>
      <div className="p-4">
        <Button autoFocus className="cta w-full" onClick={continueShopping}>
          Continue shopping
        </Button>
      </div>
    </div>
  );
}
