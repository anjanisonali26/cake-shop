import { countItems, getMessages, toMessagePayload } from "@features/Cart/domain/cart.utils";
import type { Cart, CartLine } from "@features/Cart/domain/models/cart.model";

const line = (quantity: number, attributes: CartLine["attributes"] = []) =>
  ({ quantity, attributes }) as CartLine;

describe("cart messages", () => {
  it("reads the API attribute keys and trims them", () => {
    const attributes = [
      { key: "Cake Wording", value: " Happy Birthday " },
      { key: "Greetings", value: " " },
    ];
    expect(getMessages(line(1, attributes))).toEqual({
      cakeWording: "Happy Birthday",
      greetingWording: "",
    });
  });

  it("sends both messages so neither is dropped by the API", () => {
    expect(toMessagePayload({ cakeWording: "Hi", greetingWording: "" })).toEqual({
      cakeWording: "Hi",
      greetingWording: "",
    });
  });

  it("sends spaces to clear both, because empty strings are ignored", () => {
    expect(toMessagePayload({ cakeWording: "  ", greetingWording: "" })).toEqual({
      cakeWording: " ",
      greetingWording: " ",
    });
  });
});

describe("countItems", () => {
  it("adds up quantities", () => {
    const cart = { lines: { nodes: [line(2), line(3)] } } as Cart;
    expect(countItems(cart)).toBe(5);
  });

  it("is zero without a cart", () => {
    expect(countItems(null)).toBe(0);
  });
});
