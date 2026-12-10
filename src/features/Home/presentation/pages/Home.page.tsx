import Link from "next/link";
import { Suspense } from "react";

import { SkeletonImage } from "@commons-ui/molecules/SkeletonImage";
import { Logo } from "@commons-ui/molecules/Logo";
import { buttonVariants } from "@commons-ui/systems/button";
import { ProductGridSkeleton } from "@features/Product/presentation/organisms/ProductGrid";
import { ProductList } from "@features/Product/presentation/organisms/ProductList";

// Static home page content. The photos are stand-ins for the design's artwork.
const CDN = "https://cdn.shopify.com/s/files/1/0745/6371/5346/files";
const PHOTO = {
  hero: `${CDN}/WholeEsTelerCake.jpg?v=1766363472`,
  craft: `${CDN}/REDVELVETCHRISTMASEDITION.jpg?v=1766363479`,
  group: `${CDN}/PistachioRaspberryPie.jpg?v=1766363476`,
};

export default function HomePage() {
  return (
    <>
      <section aria-labelledby="hero-title" className="relative h-[75svh] min-h-96 overflow-hidden bg-muted md:h-[88svh]">
        <SkeletonImage src={PHOTO.hero} alt="" preload sizes="100vw" className="animate-in object-cover duration-1000 zoom-in-105 motion-reduce:animate-none" />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
        <h1 id="hero-title" className="absolute bottom-8 left-4 max-w-xs animate-in text-lg font-bold text-white uppercase fill-mode-both delay-200 duration-700 fade-in slide-in-from-bottom-4 sm:left-8 md:right-16 md:bottom-16 md:left-auto md:max-w-sm md:text-2xl">
          Handcrafted delights for every occasion. Made fresh daily.
        </h1>
      </section>

      <section aria-labelledby="signature-title" className="px-4 py-8 sm:px-8">
        <div className="mb-5 flex items-center justify-between">
          <h2 id="signature-title" className="text-lg font-bold uppercase">Our signature cakes</h2>
          <Link href="/shop" className="hidden text-[0.7rem] font-bold tracking-wider uppercase underline-offset-4 hover:underline md:inline">
            Shop now
          </Link>
        </div>
        <Suspense fallback={<ProductGridSkeleton variant="rail" />}>
          <ProductList limit={4} variant="rail" />
        </Suspense>
        <Link href="/shop" className={buttonVariants({ className: "cta mt-4 w-full md:hidden" })}>
          Shop now
        </Link>
      </section>

      <section aria-labelledby="craft-title" className="relative h-96 overflow-hidden bg-footer md:h-[36rem]">
        <SkeletonImage src={PHOTO.craft} alt="" sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-transparent" />
        <div className="absolute bottom-6 left-4 max-w-md text-white sm:left-8">
          <h2 id="craft-title" className="text-lg font-bold uppercase">Union made is well made</h2>
          <p className="mt-1 text-sm text-white/80">Our cakes are crafted with premium ingredients to guarantee quality in every bite.</p>
        </div>
      </section>

      <section id="group-order" aria-labelledby="group-title" className="grid scroll-mt-14 items-center gap-6 bg-card px-4 py-8 sm:px-8 md:grid-cols-2 md:py-12">
        <div className="max-w-sm md:justify-self-center">
          <Logo className="text-primary" />
          <h2 id="group-title" className="mt-2 text-xl font-bold uppercase">Group order</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Whether you&apos;re treating clients or celebrating a company milestone, our cakes are sure to impress. We offer a variety of sizes to suit any occasion.
          </p>
          <a href="mailto:bakery@unionjkt.com?subject=Group%20order" className={buttonVariants({ className: "cta mt-4 px-6" })}>
            Discover more
          </a>
        </div>
        <div className="relative aspect-5/4 overflow-hidden">
          <SkeletonImage src={PHOTO.group} alt="Pistachio raspberry pie with a slice served" sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-bottom" />
        </div>
      </section>
    </>
  );
}
