import { formatPrice } from "@commons/utils/formatPrice";

describe("formatPrice", () => {
  it.each([
    ["600000.0", "600"],
    ["1360000.0", "1,360"],
    ["95000.0", "95"],
    ["0.0", "0"],
  ])("shows %s rupiah as %s thousand", (amount, expected) => {
    expect(formatPrice({ amount, currencyCode: "IDR" })).toBe(expected);
  });
});
