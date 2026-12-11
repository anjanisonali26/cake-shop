"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MenuIcon } from "lucide-react";
import { toast } from "sonner";

import { clearSession, useSession, useUser } from "@commons/core/Auth/infrastructure/auth.hook";
import { Logo } from "@commons-ui/molecules/Logo";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@commons-ui/systems/sheet";
import { countItems } from "@features/Cart/domain/cart.utils";
import { useCart } from "@features/Cart/infrastructure/cart.hook";

const LINK = "rounded-sm uppercase tracking-wider outline-none hover:underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-current";

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const session = useSession();
  const user = useUser();
  const { reset } = useCart();

  function signOut() {
    clearSession();
    reset(); // The cart belongs to the customer who is signing out.
    toast.success("You've been signed out.");
    onNavigate?.();
  }

  return (
    <>
      <Link href="/shop" className={LINK} onClick={onNavigate}>Shop</Link>
      <Link href="/#group-order" className={LINK} onClick={onNavigate}>Group order</Link>
      {session ? (
        <button type="button" className={`${LINK} text-left`} onClick={signOut}>
          Sign out{user ? ` (${user.firstName})` : ""}
        </button>
      ) : (
        <Link href="/login" className={LINK} onClick={onNavigate}>Account</Link>
      )}
    </>
  );
}

export function Header() {
  const pathname = usePathname();
  const { cart, setOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const count = countItems(cart);

  if (pathname === "/login" || pathname === "/register") {
    return (
      <header className="flex h-14 items-center justify-center">
        <Link href="/" className="rounded-sm text-primary"><Logo /></Link>
      </header>
    );
  }

  return (
    <header
      className={
        pathname === "/"
          ? "absolute inset-x-0 top-0 z-40 bg-linear-to-b from-black/60 to-transparent text-white"
          : "sticky top-0 z-40 bg-primary text-primary-foreground"
      }
    >
      <div className="flex h-14 items-center justify-between gap-4 px-4 text-[0.7rem] font-semibold sm:px-8">
        <Link href="/" className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-current">
          <Logo />
        </Link>
        <div className="flex items-center gap-6">
          <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
            <NavLinks />
          </nav>
          <button
            type="button"
            className={LINK}
            data-cart-target
            onClick={() => setOpen(true)}
            aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
          >
            Cart
            {count > 0 && (
              <span key={count} aria-hidden className="ml-1 inline-block motion-safe:animate-[bump_600ms_ease-out]">({count})</span>
            )}
          </button>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger className="rounded-sm p-1 md:hidden" aria-label="Open menu">
              <MenuIcon className="size-5" />
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Main" className="grid gap-5 px-4 text-sm font-semibold">
                <NavLinks onNavigate={() => setMenuOpen(false)} />
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
