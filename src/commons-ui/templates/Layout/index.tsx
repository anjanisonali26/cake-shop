"use client";

import { Suspense } from "react";

import { NavigationProgress } from "@commons-ui/molecules/NavigationProgress";
import { CartProvider } from "@features/Cart/infrastructure/cart.hook";
import { CartDrawer } from "@features/Cart/presentation/organisms/CartDrawer";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <Suspense>
        <NavigationProgress />
      </Suspense>
      <a
        href="#main"
        className="sr-only rounded-sm bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
      >
        Skip to content
      </a>
      {/* The pathname is only known at request time on dynamic routes. */}
      <Suspense fallback={<div className="h-14 bg-primary" />}>
        <Header />
      </Suspense>
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
