import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { ProductSummary } from "@features/Product/domain/models/product.model";
import { ShopCatalog } from "@features/Product/presentation/organisms/ShopCatalog";

const product = (handle: string, title: string): ProductSummary => ({
  id: handle,
  handle,
  title,
  priceRange: { maxVariantPrice: { amount: "600000", currencyCode: "IDR" } },
  media: { nodes: [] },
});

const products = [
  product("birthday-cake", "Birthday Cake"),
  product("red-velvet-christmas-edition", "Christmas Cake"),
  product("donuts", "Donuts"),
];

const titles = () => screen.queryAllByRole("heading", { level: 3 }).map((heading) => heading.textContent);

async function choose(name: string) {
  await userEvent.click(screen.getByRole("button", { name }));
  await act(async () => {});
}

describe("ShopCatalog", () => {
  it("shows every cake at first", () => {
    render(<ShopCatalog products={products} />);
    expect(titles()).toEqual(["Birthday Cake", "Christmas Cake", "Donuts"]);
  });

  it("filters by badge and marks the chosen filter", async () => {
    render(<ShopCatalog products={products} />);

    await choose("Seasonal");
    expect(titles()).toEqual(["Christmas Cake"]);
    expect(screen.getByRole("button", { name: "Seasonal" })).toHaveAttribute("aria-pressed", "true");

    await choose("Best seller");
    expect(titles()).toEqual(["Birthday Cake"]);

    await choose("All");
    expect(titles()).toHaveLength(3);
  });

  it("explains an empty result", async () => {
    render(<ShopCatalog products={[product("donuts", "Donuts")]} />);
    await choose("Seasonal");
    expect(screen.getByText("Nothing here yet")).toBeInTheDocument();
  });
});
