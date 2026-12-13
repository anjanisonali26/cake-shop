import { splitPhone } from "@features/Checkout/domain/checkout.phone";

describe("splitPhone", () => {
  it("drops the leading 0 and anything that is not a digit", () => {
    expect(splitPhone("0812-3456 7890abc")).toEqual({ code: "+62", number: "81234567890" });
  });

  it("picks up the country code from a pasted number", () => {
    expect(splitPhone("+65 8123 4567")).toEqual({ code: "+65", number: "81234567" });
  });

  it("keeps the chosen code when none is typed", () => {
    expect(splitPhone("81234567", "+60")).toEqual({ code: "+60", number: "81234567" });
  });
});
