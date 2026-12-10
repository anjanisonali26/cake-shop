import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { Product } from "@features/Product/domain/models/product.model";
import { PurchasePanel } from "@features/Product/presentation/organisms/PurchasePanel";

const addItem = jest.fn();
const setOpen = jest.fn();

jest.mock("sonner", () => ({ toast: { success: jest.fn(), error: jest.fn() } }));
jest.mock("@features/Cart/infrastructure/cart.hook", () => ({ useCart: () => ({ addItem, setOpen }) }));

const variant = (title: string, availableForSale: boolean) => ({
  id: `variant-${title}`,
  title,
  availableForSale,
  selectedOptions: [{ name: "Size", value: title }],
  price: { amount: "600000.0", currencyCode: "IDR" },
});

const product = (...variants: ReturnType<typeof variant>[]): Product => ({
  id: "product",
  title: "Birthday Cake",
  description: "Vanilla sponge",
  variants: { nodes: variants },
  options: [{ name: "Size", optionValues: [] }],
  images: { nodes: [] },
});

describe("PurchasePanel", () => {
  it("disables Add to Cart when the selected size is out of stock", async () => {
    render(<PurchasePanel product={product(variant("18", true), variant("20", false))} />);
    expect(screen.getByRole("button", { name: "Add to Cart" })).toBeEnabled();

    await userEvent.click(screen.getByRole("radio", { name: /20/ }));

    expect(screen.getByRole("button", { name: "Out of stock" })).toBeDisabled();
  });

  it("disables Add to Cart when every size is out of stock", () => {
    render(<PurchasePanel product={product(variant("18", false))} />);
    expect(screen.getByRole("button", { name: "Out of stock" })).toBeDisabled();
  });

  it("adds the chosen size, quantity and cake wording, then opens the cart", async () => {
    const user = userEvent.setup();
    render(<PurchasePanel product={product(variant("18", true), variant("24", true))} />);

    await user.click(screen.getByRole("radio", { name: /24/ }));
    await user.click(screen.getByRole("button", { name: "Increase quantity" }));
    await user.click(screen.getByText("Add cake wording"));
    await user.type(screen.getByRole("textbox", { name: "cake wording" }), "Happy Birthday!");
    await user.click(screen.getByRole("button", { name: "Add to Cart" }));

    expect(addItem).toHaveBeenCalledWith({
      variantId: "variant-24",
      quantity: 2,
      cakeWording: "Happy Birthday!",
      greetingWording: "",
    });
    expect(setOpen).toHaveBeenCalledWith(true);
  });
});
