"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Photo = {
  src: string;
  alt: string;
  title: string;
  note?: string;
  description?: string;
  distance?: string;
  highlights?: string[];
  objectPosition?: string;
};

export default function PhotoLightbox({
  photos,
  initialIndex,
  onClose,
}: {
  photos: Photo[];
  initialIndex: number;
  onClose: () => void;
}) {
  const [active, setActive] = useState(initialIndex);
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const swipe = useRef<number | null>(null);
  const photo = photos[active];
  const ringRadius = 20.5;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringProgress = photos.length > 0 ? (active + 1) / photos.length : 1;
  const ringOffset = ringCircumference * (1 - ringProgress);
  const go = (step: number) =>
    setActive((index) => (index + step + photos.length) % photos.length);

  useEffect(() => {
    const trigger =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => {
      document.body.style.overflow = overflow;
      trigger?.focus({ preventScroll: true });
    };
  }, []);

  // Safely scroll only the thumbnail strip without affecting dialog or window scroll
  useEffect(() => {
    const container = strip.current;
    if (container) {
      const child = container.children[active] as HTMLElement | undefined;
      if (child) {
        const targetScroll =
          child.offsetLeft - container.offsetWidth / 2 + child.offsetWidth / 2;
        container.scrollTo({ left: targetScroll, behavior: "smooth" });
      }
    }
    // Prevent any unwanted horizontal shifting of dialog container
    if (dialog.current) {
      dialog.current.scrollLeft = 0;
    }
  }, [active]);

  return createPortal(
    <dialog
      ref={dialog}
      aria-label="Places to discover photo gallery"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          go(1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(-1);
        }
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-x-hidden overflow-y-auto border-0 bg-[#100c09]/95 p-3 sm:px-6 sm:py-4 text-white backdrop:bg-black/90"
    >
      {/* Blurred background image backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20 blur-3xl transition-all duration-700 scale-110"
        style={{ backgroundImage: `url(${photo.src})` }}
      />

      <div className="relative grid h-full min-h-0 grid-rows-[auto_minmax(0,1fr)_auto] gap-3 sm:gap-4 w-full max-w-full overflow-x-hidden">
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-2 sm:px-4 max-w-[1500px] mx-auto w-full">
          <div className="flex items-center gap-3">
            <span
              aria-live="polite"
              className="rounded-full bg-black/60 px-4 py-1.5 text-xs sm:text-sm font-medium tabular-nums text-brass-light border border-brass-light/25 shadow-sm"
            >
              {active + 1} / {photos.length}
            </span>
            <span className="hidden sm:inline-block text-[11px] uppercase tracking-[0.22em] text-stone-300 font-medium">
              Places to Discover
            </span>
          </div>
          <button
            autoFocus
            type="button"
            onClick={onClose}
            aria-label="Close photo gallery"
            className="relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-black/60 hover:bg-black/90 text-white transition-all shadow-lg cursor-pointer !outline-none focus:outline-none focus-visible:!outline-none"
          >
            <svg
              viewBox="0 0 44 44"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
            >
              <circle
                cx="22"
                cy="22"
                r={ringRadius}
                fill="none"
                stroke="rgba(216, 190, 142, 0.22)"
                strokeWidth="1.75"
              />
              <circle
                cx="22"
                cy="22"
                r={ringRadius}
                fill="none"
                stroke="#D8BE8E"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                className="transition-[stroke-dashoffset] duration-300 ease-out"
              />
            </svg>
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
              className="relative z-10"
            >
              <path d="M1.5 1.5l11 11M12.5 1.5l-11 11" />
            </svg>
          </button>
        </div>

        {/* Middle: 2-Part Split Layout (Left: Enlarged Image, Right: Full-width Centered Description) */}
        <div className="relative min-h-0 h-full flex flex-col lg:grid lg:grid-cols-12 lg:gap-10 xl:gap-14 items-center max-w-[1500px] mx-auto w-full overflow-x-hidden overflow-y-auto lg:overflow-y-visible px-2 sm:px-6">
          {/* Left Column: Enlarged Image with navigation */}
          <div
            className="relative w-full lg:col-span-7 xl:col-span-7 h-[44vh] sm:h-[54vh] md:h-[64vh] lg:h-[72vh] xl:h-[76vh] min-h-0 flex items-center justify-center shrink-0"
            onPointerDown={(event) => {
              swipe.current = event.clientX;
            }}
            onPointerUp={(event) => {
              if (swipe.current !== null && Math.abs(event.clientX - swipe.current) > 50) {
                go(event.clientX < swipe.current ? 1 : -1);
              }
              swipe.current = null;
            }}
            onPointerCancel={() => {
              swipe.current = null;
            }}
            style={{ touchAction: "pan-y" }}
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] border border-white/10">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 65vw"
                className="object-cover"
                style={{ objectPosition: photo.objectPosition || "center" }}
                draggable={false}
                priority
              />
            </div>

            {/* Prev button */}
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => go(-1)}
              className="absolute left-3 sm:left-5 top-1/2 z-20 flex h-11 w-11 sm:h-13 sm:w-13 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 hover:bg-black/90 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 shadow-2xl cursor-pointer border border-white/20"
            >
              <svg
                width="12"
                height="20"
                viewBox="0 0 10 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7.5 2.5L2 9l5.5 6.5" />
              </svg>
            </button>

            {/* Next button */}
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => go(1)}
              className="absolute right-3 sm:right-5 top-1/2 z-20 flex h-11 w-11 sm:h-13 sm:w-13 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 hover:bg-black/90 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 shadow-2xl cursor-pointer border border-white/20"
            >
              <svg
                width="12"
                height="20"
                viewBox="0 0 10 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2.5 2.5L8 9l-5.5 6.5" />
              </svg>
            </button>
          </div>

          {/* Right Column: Full-width Description, larger typography, authentic insights */}
          <div className="w-full lg:col-span-5 xl:col-span-5 flex flex-col justify-center items-start text-left py-4 sm:py-6 px-1 sm:px-3">
            {photo.note && (
              <span className="inline-block text-xs sm:text-[13px] font-semibold uppercase tracking-[0.25em] text-brass-light mb-2.5 sm:mb-3">
                {photo.note}
              </span>
            )}
            <h3 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] text-white font-normal leading-[1.15] tracking-wide mb-3 sm:mb-4">
              {photo.title}
            </h3>
            <div className="w-16 h-[2px] bg-brass-light/60 mb-4 sm:mb-5" />
            {photo.description && (
              <p className="w-full text-base sm:text-lg lg:text-[1.125rem] text-stone-200/95 font-light leading-relaxed sm:leading-[1.78] tracking-wide mb-5">
                {photo.description}
              </p>
            )}

            {/* Additional Insights & Metadata */}
            <div className="w-full flex flex-col gap-3 pt-1">
              {photo.distance && (
                <div className="flex items-center gap-2 text-xs sm:text-sm text-stone-300">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-brass/20 text-brass-light text-xs shrink-0">
                    📍
                  </span>
                  <span>{photo.distance}</span>
                </div>
              )}

              {photo.highlights && photo.highlights.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {photo.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center text-xs font-medium text-brass-light/95 bg-brass-light/10 border border-brass-light/25 rounded-md px-3 py-1 tracking-wide"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Thumbnail Strip */}
        <div className="min-w-0 max-w-5xl mx-auto w-full pt-1 overflow-hidden">
          <div
            ref={strip}
            className="mx-auto flex w-fit max-w-full snap-x justify-start sm:justify-center gap-1.5 sm:gap-2.5 overflow-x-auto pb-1 px-2 scroll-smooth"
            aria-label="All destination photos"
          >
            {photos.map((item, index) => (
              <button
                key={`${item.title}-${index}`}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`View ${item.title}`}
                aria-current={active === index ? "true" : undefined}
                className={`relative h-12 w-16 sm:h-14 sm:w-20 shrink-0 snap-center overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                  active === index
                    ? "border-brass-light opacity-100 scale-105 shadow-lg shadow-brass/25 ring-1 ring-brass-light/50"
                    : "border-transparent opacity-50 hover:opacity-100"
                }`}
              >
                <Image
                  src={item.src}
                  alt={`${item.title} thumbnail`}
                  fill
                  unoptimized
                  sizes="96px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </dialog>,
    document.body
  );
}
