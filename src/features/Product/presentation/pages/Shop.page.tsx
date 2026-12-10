import type { Metadata } from "next";
import { Suspense } from "react";

import { PRICE_NOTE } from "@commons/utils/formatPrice";
import { ProductGridSkeleton } from "../organisms/ProductGrid";
import { ProductList } from "../organisms/ProductList";

export const metadata: Metadata = { title: "Shop" };

export default function ShopPage() {
  return (
    <div className="px-4 py-8 sm:px-8">
      <h1 className="text-lg font-bold uppercase">Handcrafted signature cakes</h1>
      <p className="mb-6 font-serif text-xs text-muted-foreground italic">{PRICE_NOTE}</p>
      <Suspense fallback={<ProductGridSkeleton />}>
        <ProductList />
      </Suspense>
    </div>
  );
}
