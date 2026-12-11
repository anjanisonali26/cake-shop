import { act, fireEvent, render, screen } from "@testing-library/react";

import { Carousel } from "@commons-ui/molecules/Carousel";

const order = () => screen.getAllByRole("listitem").map((item) => item.textContent);
const tick = () => act(async () => void (await jest.advanceTimersByTimeAsync(4000)));

const setup = () =>
  render(
    <Carousel label="Cakes">
      <p key="a">A</p>
      <p key="b">B</p>
      <p key="c">C</p>
    </Carousel>,
  );

beforeEach(() => {
  jest.useFakeTimers();
  window.matchMedia = jest.fn().mockReturnValue({ matches: false });
});
afterEach(() => jest.useRealTimers());

describe("Carousel", () => {
  it("moves left on its own and loops around", async () => {
    setup();
    await tick();
    expect(order()).toEqual(["B", "C", "A"]);
    await tick();
    await tick();
    expect(order()).toEqual(["A", "B", "C"]);
  });

  it("waits while a card or arrow has focus", async () => {
    setup();
    fireEvent.focus(screen.getByRole("button", { name: "Next cake" }));
    await tick();
    expect(order()).toEqual(["A", "B", "C"]);
  });

  it("moves with the previous and next buttons", async () => {
    setup();
    await act(async () => void fireEvent.click(screen.getByRole("button", { name: "Previous cake" })));
    expect(order()).toEqual(["C", "A", "B"]);
    await act(async () => void fireEvent.click(screen.getByRole("button", { name: "Next cake" })));
    expect(order()).toEqual(["A", "B", "C"]);
  });

  it("does not move on its own for reduced motion", async () => {
    window.matchMedia = jest.fn().mockReturnValue({ matches: true });
    setup();
    await tick();
    expect(order()).toEqual(["A", "B", "C"]);
  });
});
