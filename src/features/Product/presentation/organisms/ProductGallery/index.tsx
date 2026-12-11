"use client";

import { useState, ViewTransition } from "react";

import { SkeletonImage } from "@commons-ui/molecules/SkeletonImage";
import type { ShopImage } from "@commons/types/shop.type";

type ProductGalleryProps = { images: ShopImage[]; title: string; transitionName: string };

export function ProductGallery({ images, title, transitionName }: ProductGalleryProps) {
  const [selected, setSelected] = useState(0);
  const current = images[selected] ?? images[0];

  return (
    <div className="md:sticky md:top-14 md:h-[calc(100svh-3.5rem)] md:self-start">
      <ViewTransition name={transitionName} share="morph" default="none">
      <div data-product-photo className="relative aspect-square overflow-hidden bg-muted md:aspect-auto md:h-full">
        {current && (
          <SkeletonImage
            key={current.id}
            src={current.url}
            alt={title}
            preload
            sizes="(min-width: 768px) 50vw, 100vw"
            className="animate-in object-cover duration-300 fade-in"
          />
        )}
        {images.length > 1 && (
          <ul className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
            {images.map((image, index) => (
              <li key={image.id}>
                <button
                  type="button"
                  aria-label={`Show photo ${index + 1} of ${images.length}`}
                  aria-pressed={index === selected}
                  onClick={() => setSelected(index)}
                  className="relative block size-14 overflow-hidden border-2 border-white/60 outline-none focus-visible:ring-3 focus-visible:ring-ring aria-pressed:border-primary"
                >
                  <SkeletonImage src={image.url} alt="" sizes="56px" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      </ViewTransition>
    </div>
  );
}
