import type { Money } from "@commons/types/shop.type";

/** The design shows every price in thousands of rupiah: 900 means Rp 900.000. */
export function formatPrice({ amount }: Money) {
  return new Intl.NumberFormat("en-US").format(Math.round(Number(amount) / 1000));
}

export const PRICE_NOTE = "*All prices shown are in thousands of rupiah";
