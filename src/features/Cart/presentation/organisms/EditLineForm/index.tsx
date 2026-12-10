"use client";

import { useState } from "react";
import { toast } from "sonner";

import { errorMessage } from "@commons/utils/errorMessage";
import { formatPrice } from "@commons/utils/formatPrice";
import { Button } from "@commons-ui/systems/button";
import { getMessages, toMessagePayload } from "@features/Cart/domain/cart.utils";
import type { CartLine } from "@features/Cart/domain/models/cart.model";
import { useCart } from "@features/Cart/infrastructure/cart.hook";
import { MessageFields } from "../../molecules/MessageFields";
import { QuantityStepper } from "../../molecules/QuantityStepper";

export function EditLineForm({ line }: { line: CartLine }) {
  const { updateLine, setView } = useCart();
  const [messages, setMessages] = useState(() => getMessages(line));
  const [quantity, setQuantity] = useState(line.quantity);
  const [saving, setSaving] = useState(false);
  const name = line.merchandise.product.title;

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const before = getMessages(line);
    const messagesChanged =
      before.cakeWording !== messages.cakeWording.trim() ||
      before.greetingWording !== messages.greetingWording.trim();
    setSaving(true);
    try {
      await updateLine({ lineId: line.id, quantity, ...(messagesChanged ? toMessagePayload(messages) : {}) });
      toast.success("Cart updated");
      setView({ name: "list" });
    } catch (error) {
      toast.error(errorMessage(error));
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 overflow-y-auto px-4">
        <h3 className="border-b pb-3 text-sm font-bold uppercase">{name}</h3>
        <MessageFields idPrefix="edit" value={messages} onChange={setMessages} />
        <div className="flex items-center justify-between py-3">
          <QuantityStepper label={name} value={quantity} onChange={setQuantity} />
          <p className="font-serif font-bold text-maroon">
            {formatPrice({ ...line.merchandise.price, amount: String(Number(line.merchandise.price.amount) * quantity) })}
          </p>
        </div>
      </div>
      <div className="p-4">
        <Button type="submit" className="cta w-full" disabled={saving}>
          {saving ? "Updating…" : "Update"}
        </Button>
      </div>
    </form>
  );
}
