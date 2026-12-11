"use client";
import { useCallback, useEffect, useRef, useState, type Ref, type VideoHTMLAttributes } from "react";

type ScrollVideoProps = Omit<VideoHTMLAttributes<HTMLVideoElement>, "src"> & {
  src: string;
  ref?: Ref<HTMLVideoElement>;
  /** Share of the video that must be on screen before it loads and plays. */
  threshold?: number;
  /** Drop the file when scrolled away (saves memory). Set false to keep it buffered, e.g. for the hero. */
  unload?: boolean;
  /**
   * Draw the poster as an image under the video so the video can fade in over it.
   * Set false when the caller already renders its own image underneath.
   */
  posterLayer?: boolean;
};

/**
 * Drop-in <video> that follows the same pattern as SEOVideo (used across our projects):
 * the file is only attached once the video scrolls into view, it plays while visible,
 * and it pauses (and by default unloads) when scrolled away or when the tab is hidden.
 * The poster shows meanwhile; once real frames play, the video fades in over it (1.4s).
 * Pass the same positioning classes as before (e.g. "absolute inset-0 h-full w-full object-cover").
 */
export default function ScrollVideo({
  src,
  ref,
  poster,
  threshold = 0.35,
  unload = true,
  posterLayer = true,
  autoPlay = true,
  className = "",
  onPlaying,
  ...rest
}: ScrollVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [ready, setReady] = useState(false);

  const setRefs = useCallback(
    (el: HTMLVideoElement | null) => {
      videoRef.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) ref.current = el;
    },
    [ref],
  );

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.intersectionRatio >= threshold),
      { threshold: [0, threshold, 0.6] },
    );
    observer.observe(el);
    const onVisibility = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [threshold]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isVisible) {
      if (video.getAttribute("src") !== src) {
        video.src = src;
        video.load();
      }
      if (autoPlay && pageVisible) {
        if (rest.muted) video.muted = true;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    } else {
      video.pause();
      if (unload && video.getAttribute("src")) {
        video.removeAttribute("src");
        video.load();
        // Back to the poster; the video fades in again next time it plays.
        setReady(false);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible, pageVisible, src, autoPlay, unload]);

  return (
    <>
      {poster && posterLayer && (
        // Plain <img>: same classes as the video so it sits exactly underneath; loads lazily.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={poster} alt="" aria-hidden="true" loading="lazy" decoding="async" className={className} />
      )}
      <video
        ref={setRefs}
        // With a poster layer the image underneath is the preview; otherwise keep the native poster.
        poster={posterLayer ? undefined : poster}
        className={`${className} ${ready ? "video-fade-in" : "video-wait"}`}
        onPlaying={(e) => {
          setReady(true);
          onPlaying?.(e);
        }}
        {...rest}
      />
    </>
  );
}
