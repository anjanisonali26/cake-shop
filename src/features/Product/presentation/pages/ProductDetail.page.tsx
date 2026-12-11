import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, ViewTransition } from "react";

import { ErrorState } from "@commons-ui/molecules/ErrorState";
import { Skeleton } from "@commons-ui/systems/skeleton";
import { getBadge } from "@features/Product/domain/product.badge";
import { getProduct } from "@features/Product/infrastructure/product.query";
import { ProductBadge } from "../molecules/ProductBadge";
import { ProductGallery } from "../organisms/ProductGallery";
import { PurchasePanel } from "../organisms/PurchasePanel";

type Props = PageProps<"/products/[handle]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProduct(handle).catch(() => null);
  return product ? { title: product.title, description: product.description } : { title: "Cake" };
}

async function ProductDetail({ params }: Pick<Props, "params">) {
  const { handle } = await params;
  const product = await getProduct(handle).catch(() => undefined);
  if (product === undefined) return <ErrorState title="Couldn't load this cake" />;
  if (product === null) notFound();
  const badge = getBadge({ handle });

  return (
    <>
      <nav aria-label="Breadcrumb" className="border-t border-white/10 bg-primary px-4 py-2 text-[0.65rem] font-bold tracking-wider text-primary-foreground uppercase sm:px-8">
        <ol className="flex flex-wrap gap-2">
          <li><Link href="/" className="hover:underline">Home</Link> <span aria-hidden>·</span></li>
          <li><Link href="/shop" className="hover:underline">Shop</Link> <span aria-hidden>·</span></li>
          <li aria-current="page">{product.title}</li>
        </ol>
      </nav>
      <article className="grid animate-in fade-in md:grid-cols-2">
        <ProductGallery key={product.id} images={product.images.nodes} title={product.title} transitionName={`cake-${handle}`} />
        <div className="flex min-w-0 flex-col">
          <PurchasePanel
            key={product.id}
            product={product}
            badge={badge && <ProductBadge>{badge}</ProductBadge>}
          />
        </div>
      </article>
    </>
  );
}

function ProductDetailSkeleton() {
  return (
    <div role="status" aria-label="Loading cake" className="grid gap-6 md:grid-cols-2">
      <Skeleton className="aspect-square rounded-none" />
      <div className="grid content-start gap-4 p-6">
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-12" />
        <Skeleton className="h-16" />
        <Skeleton className="h-40" />
      </div>
    </div>
  );
}

export default function ProductDetailPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <ViewTransition exit="fade-out" default="none">
          <ProductDetailSkeleton />
        </ViewTransition>
      }
    >
      <ViewTransition enter="rise" default="none">
        <ProductDetail params={params} />
      </ViewTransition>
    </Suspense>
  );
}
