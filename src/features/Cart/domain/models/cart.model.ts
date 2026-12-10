import type { Money, ShopImage } from "@commons/types/shop.type";

export type CartLine = {
  id: string;
  quantity: number;
  attributes: { key: string; value: string }[];
  merchandise: {
    id: string;
    title: string;
    availableForSale: boolean;
    product: { title: string };
    price: Money;
    image: ShopImage | null;
  };
};

export type Cart = {
  id: string;
  buyerIdentity: {
    customer: { email: string; firstName: string; lastName: string } | null;
  };
  cost: { subtotalAmount: Money };
  lines: { nodes: CartLine[] };
};

/** Attribute keys the API uses on cart lines */
export const CART_ATTRIBUTE = {
  cakeWording: "Cake Wording",
  greetingWording: "Greetings",
} as const;
