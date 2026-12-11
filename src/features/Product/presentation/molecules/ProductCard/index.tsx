import { ViewTransition } from "react";

import { SkeletonImage } from "@commons-ui/molecules/SkeletonImage";
import { formatPrice } from "@commons/utils/formatPrice";
import { getBadge } from "@features/Product/domain/product.badge";
import type { ProductSummary } from "@features/Product/domain/models/product.model";
import { ProductLink } from "../ProductLink";
import { ProductBadge } from "../ProductBadge";

export function ProductCard({ product }: { product: ProductSummary }) {
  const image = product.media.nodes[0]?.previewImage;
  const badge = getBadge(product);
  return (
    <article className="group relative">
      <ViewTransition name={`cake-${product.handle}`} share="morph" default="none">
      <div className="relative aspect-4/5 overflow-hidden bg-muted">
        {image && (
          <SkeletonImage
            src={image.url}
            alt={image.altText || product.title}
            sizes="(min-width: 1024px) 25vw, 70vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
          />
        )}
        {badge && <ProductBadge className="absolute top-2 right-0">{badge}</ProductBadge>}
        {/* A hint that slides up on hover or focus; the title is the real link. */}
        <span aria-hidden className="absolute inset-x-0 bottom-0 translate-y-full bg-primary/75 py-3 text-center text-[0.7rem] font-bold tracking-widest text-primary-foreground uppercase backdrop-blur-sm transition-transform duration-300 ease-out group-focus-within:translate-y-0 group-hover:translate-y-0 motion-reduce:transition-none [@media(hover:none)]:hidden">
          View cake
        </span>
      </div>
      </ViewTransition>
      <div className="mt-3 flex items-start justify-between gap-2">
        <h3 className="text-xs font-bold uppercase">
          {/* The pseudo-element makes the whole card clickable. */}
          <ProductLink
            href={`/products/${product.handle}`}
            className="outline-none after:absolute after:inset-0 focus-visible:after:ring-3 focus-visible:after:ring-ring"
          >
            {product.title}
          </ProductLink>
        </h3>
        <p className="font-serif text-sm font-bold text-maroon">
          <span className="sr-only">Price up to </span>
          {formatPrice(product.priceRange.maxVariantPrice)}
        </p>
      </div>
    </article>
  );
}
