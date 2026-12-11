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

const HEADLINE = ["Handcrafted delights", "for every occasion.", "Made fresh daily."];

export default function HomePage() {
  return (
    <>
      <section aria-labelledby="hero-title" className="relative h-[75svh] min-h-96 overflow-clip bg-muted md:h-[88svh]">
        <SkeletonImage src={PHOTO.hero} alt="" preload sizes="100vw" className="parallax-hero object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
        <h1 id="hero-title" className="parallax-title absolute bottom-8 left-4 max-w-xs text-lg font-bold text-white uppercase sm:left-8 md:right-16 md:bottom-16 md:left-auto md:max-w-sm md:text-2xl">
          {HEADLINE.map((line, index) => (
            <span key={line} className="block overflow-clip">
              <span className="block motion-safe:animate-[line-up_900ms_cubic-bezier(0.2,0.7,0.2,1)_both]" style={{ animationDelay: `${250 + index * 160}ms` }}>
                {line}{" "}
              </span>
            </span>
          ))}
        </h1>
        <span aria-hidden className="absolute bottom-3 left-1/2 hidden h-8 w-px bg-white/70 motion-safe:animate-[scroll-cue_1.8s_ease-in-out_infinite] md:block" />
      </section>

      <section aria-labelledby="signature-title" className="px-4 py-8 sm:px-8">
        <div className="mb-5 flex items-center justify-between">
          <h2 id="signature-title" className="text-lg font-bold uppercase">Our signature cakes</h2>
          <Link href="/shop" className="hidden text-[0.7rem] font-bold tracking-wider uppercase underline-offset-4 hover:underline md:inline">
            Shop now
          </Link>
        </div>
        <Suspense fallback={<ProductGridSkeleton variant="carousel" />}>
          <ProductList limit={4} variant="carousel" />
        </Suspense>
        <Link href="/shop" className={buttonVariants({ className: "cta mt-4 w-full md:hidden" })}>
          Shop now
        </Link>
      </section>

      <section aria-labelledby="craft-title" className="relative h-96 overflow-clip bg-footer md:h-[36rem]">
        <SkeletonImage src={PHOTO.craft} alt="" sizes="100vw" className="parallax object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-transparent" />
        <div className="reveal absolute bottom-6 left-4 max-w-md text-white sm:left-8">
          <h2 id="craft-title" className="text-lg font-bold uppercase">Union made is well made</h2>
          <p className="mt-1 text-sm text-white/80">Our cakes are crafted with premium ingredients to guarantee quality in every bite.</p>
        </div>
      </section>

      <section id="group-order" aria-labelledby="group-title" className="grid scroll-mt-14 items-center gap-6 bg-card px-4 py-8 sm:px-8 md:grid-cols-2 md:py-12">
        <div className="reveal max-w-sm md:justify-self-center">
          <Logo className="text-primary" />
          <h2 id="group-title" className="mt-2 text-xl font-bold uppercase">Group order</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Whether you&apos;re treating clients or celebrating a company milestone, our cakes are sure to impress. We offer a variety of sizes to suit any occasion.
          </p>
          <a href="mailto:bakery@unionjkt.com?subject=Group%20order" className={buttonVariants({ className: "cta mt-4 px-6" })}>
            Discover more
          </a>
        </div>
        <div className="reveal relative aspect-5/4 overflow-clip">
          <SkeletonImage src={PHOTO.group} alt="Pistachio raspberry pie with a slice served" sizes="(min-width: 768px) 50vw, 100vw" className="parallax-soft object-cover object-bottom" />
        </div>
      </section>
    </>
  );
}
