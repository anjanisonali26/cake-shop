import { CART_ATTRIBUTE, type Cart, type CartLine } from "./models/cart.model";

export const MESSAGE_LIMIT = { cakeWording: 30, greetingWording: 120 } as const;
export const MAX_QUANTITY = 99;

export type CartMessages = { cakeWording: string; greetingWording: string };

export function getMessages(line: CartLine): CartMessages {
  const read = (key: string) =>
    line.attributes.find((attribute) => attribute.key === key)?.value.trim() ??
    "";
  return {
    cakeWording: read(CART_ATTRIBUTE.cakeWording),
    greetingWording: read(CART_ATTRIBUTE.greetingWording),
  };
}

// The API replaces both messages with whatever is sent, and ignores the update
// when both are empty. A single space is how a message gets cleared.
export function toMessagePayload({
  cakeWording,
  greetingWording,
}: CartMessages): CartMessages {
  const cake = cakeWording.trim();
  const greeting = greetingWording.trim();
  if (!cake && !greeting) return { cakeWording: " ", greetingWording: " " };
  return { cakeWording: cake, greetingWording: greeting };
}

export function countItems(cart: Cart | null) {
  return cart?.lines.nodes.reduce((total, line) => total + line.quantity, 0) ?? 0;
}
