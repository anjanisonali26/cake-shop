import { earliestDeliveryDate, validateDelivery } from "@features/Checkout/domain/checkout.validation";

const valid = { deliveryDate: "2030-05-02", deliveryTime: "3PM - 5PM", phone: "081234567890" };

beforeEach(() => jest.useFakeTimers().setSystemTime(new Date(2030, 4, 1, 10)));
afterEach(() => jest.useRealTimers());

describe("delivery validation", () => {
  it("starts delivery from tomorrow, across a month end too", () => {
    expect(earliestDeliveryDate()).toBe("2030-05-02");
    expect(earliestDeliveryDate(new Date(2030, 11, 31))).toBe("2031-01-01");
  });

  it("accepts complete details", () => {
    expect(validateDelivery(valid)).toEqual({});
  });

  it("requires every field", () => {
    const errors = validateDelivery({ deliveryDate: "", deliveryTime: "", phone: "" });
    expect(Object.keys(errors)).toEqual(["deliveryDate", "deliveryTime", "phone"]);
  });

  it("rejects delivery today", () => {
    expect(validateDelivery({ ...valid, deliveryDate: "2030-05-01" }).deliveryDate).toBeDefined();
  });

  it.each(["+62 812-3456-7890", "081234567", "+6581234567"])("accepts the phone number %s", (phone) => {
    expect(validateDelivery({ ...valid, phone }).phone).toBeUndefined();
  });

  it.each(["1234567", "phone", "+6281234567890123"])("rejects the phone number %s", (phone) => {
    expect(validateDelivery({ ...valid, phone }).phone).toBeDefined();
  });
});
