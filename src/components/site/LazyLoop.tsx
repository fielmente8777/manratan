"use client";

import { useEffect, useRef, type CSSProperties } from "react";

type Props = {
  /** Full HD file for laptops and larger screens. */
  src: string;
  /** Lighter file for phones (screens up to 767 px wide). Falls back to `src`. */
  srcMobile?: string;
  poster?: string;
  className?: string;
  style?: CSSProperties;
  /** How far outside the screen to start loading, e.g. "200px 0px". */
  rootMargin?: string;
};

/** Data Saver (Android Chrome "Lite mode" and similar) asks sites to send less data. */
export const wantsLessData = () =>
  typeof navigator !== "undefined" &&
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

/**
 * A muted background loop that downloads nothing until it comes near the screen, plays while it is on screen and
 * pauses when it scrolls away. Until then (or if autoplay is blocked, e.g. iPhone Low Power Mode) the poster shows,
 * never a black box. With Data Saver on, only the poster is shown.
 */
export default function LazyLoop({ src, srcMobile, poster, className, style, rootMargin = "200px 0px" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || wantsLessData()) return;
    // Muted must be set as a property for iOS to allow autoplay.
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;

    const file = srcMobile && window.matchMedia("(max-width: 767px)").matches ? srcMobile : src;

    const io = new IntersectionObserver(
      (entries) => {
        const onScreen = entries[entries.length - 1]?.isIntersecting;
        if (onScreen) {
          if (v.getAttribute("src") !== file) v.src = file;
          void v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      },
      { rootMargin },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src, srcMobile, rootMargin]);

  return (
    <video
      ref={ref}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      className={className}
      style={style}
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
