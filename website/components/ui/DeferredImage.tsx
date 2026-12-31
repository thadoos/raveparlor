"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef } from "react";
import { usePageLoaded } from "@/lib/hooks/use-page-loaded";

type DeferredImageProps = Omit<ImageProps, "loading" | "preload" | "priority" | "ref">;

export function DeferredImage({ alt, ...props }: DeferredImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const pageLoaded = usePageLoaded();

  useEffect(() => {
    const image = imageRef.current;
    if (!pageLoaded || !image) return;
    const isDisplayed = image.getClientRects().length > 0;
    if (isDisplayed) image.loading = "eager";
  }, [pageLoaded]);

  return <Image {...props} ref={imageRef} alt={alt} loading="lazy" />;
}
