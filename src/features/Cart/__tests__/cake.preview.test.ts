import { wrapWording } from "@features/Cart/domain/cake.preview";

describe("wrapWording", () => {
  it("keeps short wording on one line", () => {
    expect(wrapWording("Happy Birthday!")).toEqual(["Happy Birthday!"]);
  });

  it("wraps between words", () => {
    expect(wrapWording("Happy 30th Birthday Dina")).toEqual(["Happy 30th", "Birthday Dina"]);
  });

  it("cuts a word that is longer than a line", () => {
    expect(wrapWording("abcdefghijklmnopqrst")).toEqual(["abcdefghijklmnop", "qrst"]);
  });

  it("gives no lines for blank wording", () => {
    expect(wrapWording("   ")).toEqual([]);
  });
});
