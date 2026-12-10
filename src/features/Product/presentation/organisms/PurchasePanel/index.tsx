"use client";

import { useState } from "react";
import { toast } from "sonner";

import { errorMessage } from "@commons/utils/errorMessage";
import { formatPrice, PRICE_NOTE } from "@commons/utils/formatPrice";
import { Button } from "@commons-ui/systems/button";
import { toMessagePayload } from "@features/Cart/domain/cart.utils";
import { useCart } from "@features/Cart/infrastructure/cart.hook";
import { MessageFields } from "@features/Cart/presentation/molecules/MessageFields";
import { QuantityStepper } from "@features/Cart/presentation/molecules/QuantityStepper";
import type { Product } from "@features/Product/domain/models/product.model";

const NO_MESSAGES = { cakeWording: "", greetingWording: "" };

const TERMS = [
  "Please allow up to 2 hours for preparation before dispatch.",
  "Minimum purchase of IDR 350,000 (subtotal) for slice cake is required for delivery.",
  "Delivery is available with a flat fare of IDR 25,000 (DKI Jakarta, Alam Sutera, BSD, Gading Serpong & Karawaci), IDR 125,000 (Depok, Tangerang & Bekasi), IDR 250,000 (Bogor) & IDR 50,000 (Surabaya).",
  "Please note: our cakes may contain allergens such as nuts, dairy, and gluten.",
  "Cancellations may be accommodated for orders that have not yet been dispatched or scheduled for same day delivery. Please allow up to 14 working days for the refund process.",
];

export function PurchasePanel({ product, badge }: { product: Product; badge?: React.ReactNode }) {
  const { addItem, setOpen } = useCart();
  const variants = product.variants.nodes;
  const [variantId, setVariantId] = useState(
    () => (variants.find((item) => item.availableForSale) ?? variants[0])?.id,
  );
  const [quantity, setQuantity] = useState(1);
  const [messages, setMessages] = useState(NO_MESSAGES);
  const [adding, setAdding] = useState(false);
  // Remounting the message fields unticks their checkboxes after adding.
  const [formVersion, setFormVersion] = useState(0);

  const variant = variants.find((item) => item.id === variantId);
  const available = !!variant?.availableForSale;
  const showOptions = !(variants.length === 1 && variants[0].title === "Default Title");

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!variant || !available) return;
    setAdding(true);
    try {
      const hasMessage = messages.cakeWording.trim() || messages.greetingWording.trim();
      await addItem({ variantId: variant.id, quantity, ...(hasMessage ? toMessagePayload(messages) : {}) });
      toast.success("Added to cart", { description: product.title });
      setQuantity(1);
      setMessages(NO_MESSAGES);
      setFormVersion((version) => version + 1);
      setOpen(true);
    } catch (error) {
      toast.error("Couldn't add to cart", { description: errorMessage(error) });
    } finally {
      setAdding(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-1 flex-col">
      <div className="flex-1 px-4 py-6 sm:px-10">
        {badge}
        <div className="mt-3 flex items-start justify-between gap-4">
          <h1 className="text-xl font-bold uppercase">{product.title}</h1>
          {variant && (
            <p className="font-serif text-xl font-bold text-maroon" aria-live="polite">
              {formatPrice(variant.price)}
            </p>
          )}
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{product.description}</p>
        <p className="mt-1 font-serif text-xs text-muted-foreground italic">{PRICE_NOTE}</p>

        {showOptions && (
          <fieldset className="mt-5 border-t pt-4">
            <legend className="float-left mb-3 w-full text-xs font-bold tracking-wider uppercase">
              Cake {product.options[0]?.name.toLowerCase() ?? "option"}
            </legend>
            <div className="clear-left grid grid-cols-2 gap-2 sm:grid-cols-4">
              {variants.map((item) => {
                const isCm = /^\d+$/.test(item.title);
                return (
                  <label key={item.id} className="cursor-pointer">
                    <input
                      type="radio"
                      name="variant"
                      value={item.id}
                      checked={item.id === variantId}
                      onChange={() => setVariantId(item.id)}
                      className="peer sr-only"
                    />
                    <span className="flex h-16 flex-col items-center justify-center border text-maroon transition peer-checked:border-foreground peer-checked:bg-card peer-focus-visible:ring-3 peer-focus-visible:ring-ring">
                      <span className={`font-serif text-xl font-bold uppercase ${item.availableForSale ? "" : "line-through opacity-50"}`}>
                        {item.title}
                      </span>
                      {isCm && <span className="text-[0.65rem] text-muted-foreground">cm</span>}
                      {!item.availableForSale && <span className="sr-only">(out of stock)</span>}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        <div className="mt-4 border-t">
          <MessageFields key={formVersion} idPrefix="product" value={messages} onChange={setMessages} />
        </div>

        <section aria-labelledby="terms-title" className="mt-4">
          <h2 id="terms-title" className="text-xs font-bold tracking-wider uppercase">Terms &amp; conditions</h2>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-muted-foreground">
            {TERMS.map((term) => <li key={term}>{term}</li>)}
          </ul>
        </section>
      </div>

      <div className="sticky bottom-0 flex items-end justify-between gap-4 border-t bg-card px-4 py-3 sm:px-10">
        <div>
          <p className="text-[0.65rem] tracking-wider text-muted-foreground uppercase">Quantity</p>
          <QuantityStepper label={product.title} value={quantity} onChange={setQuantity} disabled={!available} />
        </div>
        <Button type="submit" className="cta px-8" disabled={!available || adding}>
          {!available ? "Out of stock" : adding ? "Adding…" : "Add to Cart"}
        </Button>
      </div>
    </form>
  );
}
