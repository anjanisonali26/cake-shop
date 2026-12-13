import { render, screen } from "@testing-library/react";

import { CheckoutSteps } from "@features/Checkout/presentation/molecules/CheckoutSteps";

it("marks only the current checkout step", () => {
  const { rerender } = render(<CheckoutSteps step={0} />);
  const current = () => screen.getAllByRole("listitem").filter((item) => item.getAttribute("aria-current") === "step").map((item) => item.textContent);
  expect(current()).toEqual(["Cart"]);

  rerender(<CheckoutSteps step={2} />);
  expect(current()).toEqual(["Done"]);
});
