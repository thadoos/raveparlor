import Image from "next/image";
import { Editable } from "@/components/edit/Editable";
import { cx } from "@/lib/cx";
import type { ResolvedImage } from "@/lib/content/view";
import type { SiteInfo } from "@/lib/data/site";
import { formatAddressShort, formatHoursSummary } from "@/lib/format";
import styles from "./ParlorSlide.module.css";

interface ParlorSlideProps {
  site: SiteInfo;
  image: ResolvedImage;
}

export function ParlorSlide({ site, image }: ParlorSlideProps) {
  return (
    <section className={cx("slide", "phone-only", styles.slide)} id="parlor" data-tone="dark">
      <div className="layer">
        <Editable target={{ kind: "image", slot: "parlor" }}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="100vw"
            className={styles.reception}
            style={{ objectPosition: image.position }}
            loading="eager"
          />
        </Editable>
        <div className="scrim"></div>
        <div className="wordmark" aria-hidden="true">
          <span className="wordmark-logo">
            <span className="logo-mark"></span>
          </span>
        </div>
        <div className="cap">
          <strong>{formatAddressShort(site)}</strong>
          <Editable target={{ kind: "hours" }}>{formatHoursSummary(site, " · ")}</Editable>
        </div>
      </div>
    </section>
  );
}
