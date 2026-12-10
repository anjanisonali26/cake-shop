"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

import { Skeleton } from "@commons-ui/systems/skeleton";

/**
 * A `fill` image with a skeleton behind it until it has loaded. The parent must
 * be positioned. The image is never hidden, so it still shows without JavaScript.
 */
export function SkeletonImage({ alt, ...props }: Omit<ImageProps, "fill" | "onLoad" | "onError">) {
  const [done, setDone] = useState(false);
  return (
    <>
      {!done && <Skeleton aria-hidden className="absolute inset-0 rounded-none motion-reduce:animate-none" />}
      <Image {...props} alt={alt} fill onLoad={() => setDone(true)} onError={() => setDone(true)} />
    </>
  );
}
