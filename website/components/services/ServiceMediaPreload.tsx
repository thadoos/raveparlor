"use client";

import Image from "next/image";
import { useSiteView } from "@/components/site/site-view-context";
import { CATEGORY_ORDER } from "@/lib/data/services";
import { usePageLoaded } from "@/lib/hooks/use-page-loaded";
import { SERVICE_MEDIA_SIZES } from "./ServiceMedia";

export function ServiceMediaPreload() {
  const { menu } = useSiteView();
  const pageLoaded = usePageLoaded();

  if (!pageLoaded) return null;

  return (
    <div hidden>
      {CATEGORY_ORDER.map((key) => {
        const { media } = menu[key];
        return (
          <Image
            key={key}
            src={media.src}
            alt=""
            width={media.width}
            height={media.height}
            sizes={SERVICE_MEDIA_SIZES}
            loading="eager"
            fetchPriority="low"
          />
        );
      })}
    </div>
  );
}
