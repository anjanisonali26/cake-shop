import Link from "next/link";
import { CakeSliceIcon } from "lucide-react";

import { EmptyState } from "@commons-ui/molecules/EmptyState";
import { buttonVariants } from "@commons-ui/systems/button";

export default function NotFound() {
  return (
    <div className="pt-14">
      <EmptyState icon={<CakeSliceIcon className="size-6" />} title="Page not found" description="The cake or page you're looking for isn't here.">
        <Link href="/shop" className={buttonVariants({ className: "cta px-6" })}>
          Go to shop
        </Link>
      </EmptyState>
    </div>
  );
}
