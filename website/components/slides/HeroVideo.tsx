"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { cx } from "@/lib/cx";
import type { ResolvedImage } from "@/lib/content/view";
import type { SiteInfo } from "@/lib/data/site";
import { formatAddressShort, formatHoursSummary } from "@/lib/format";
import { REDUCED_MOTION_QUERY } from "@/lib/deck/constants";
import styles from "./HeroVideo.module.css";

const VIDEO_SRC = "/videos/hero.mp4";
const POSTER_SRC = "/videos/hero-poster.jpg";

interface HeroVideoProps {
  site: SiteInfo;
  large: ResolvedImage;
  small: ResolvedImage;
}

export function HeroVideo({ site, large, small }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const query = window.matchMedia(REDUCED_MOTION_QUERY);
    const sync = () => {
      if (query.matches) video.pause();
      else void video.play().catch(() => {});
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return (
    <section className={cx("slide", styles.slide)} data-tone="light">
      <div className={styles.grid}>
        <div className={cx(styles.tile, styles.largeTile)}>
          <Image
            src={large.src}
            alt={large.alt}
            fill
            sizes="(max-width: 820px) 100vw, 66vw"
            className={cx(styles.fill, styles.largeImage)}
            style={{ objectPosition: large.position }}
          />
          <div className={styles.overlay}>
            <div className="scrim"></div>
            <div className="wordmark" aria-hidden="true">
              <span className="wordmark-logo">
                <span className="logo-mark"></span>
              </span>
            </div>
            <div className="cap">
              <strong>{formatAddressShort(site)}</strong>
              {formatHoursSummary(site, " · ")}
            </div>
          </div>
        </div>
        <div className={cx(styles.tile, styles.videoTile)}>
          <video
            ref={videoRef}
            className={styles.fill}
            src={VIDEO_SRC}
            poster={POSTER_SRC}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          />
        </div>
        <div className={cx(styles.tile, styles.smallTile)}>
          <Image
            src={small.src}
            alt={small.alt}
            fill
            sizes="(max-width: 820px) 50vw, 33vw"
            className={styles.fill}
            style={{ objectPosition: small.position }}
          />
        </div>
      </div>
    </section>
  );
}
