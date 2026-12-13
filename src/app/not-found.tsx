import Link from "next/link";

import { EmptyState } from "@commons-ui/molecules/EmptyState";
import { BittenCake } from "@commons-ui/molecules/Illustrations/BittenCake";
import { buttonVariants } from "@commons-ui/systems/button";

export default function NotFound() {
  return (
    <div className="pt-14">
      <EmptyState art={<BittenCake />} title="Page not found" description="Looks like someone ate this page. The cake or page you're looking for isn't here.">
        <Link href="/shop" className={buttonVariants({ className: "cta px-6" })}>
          Go to shop
        </Link>
      </EmptyState>
    </div>
  );
}
