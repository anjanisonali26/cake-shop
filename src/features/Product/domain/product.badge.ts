// The API sends no badge for these products yet, so they are hardcoded as the
// brief asks. A flag from the API takes priority.
const HARDCODED: Record<string, string> = {
  "birthday-cake": "Best seller",
  "nutella-ferrero": "Best seller",
  "red-velvet-christmas-edition": "Seasonal",
  "pistachio-raspberry-pie": "Seasonal",
};

export function getBadge(product: { handle: string; bestseller?: unknown; seasonal?: unknown }) {
  if (product.bestseller) return "Best seller";
  if (product.seasonal) return "Seasonal";
  return HARDCODED[product.handle];
}
