import Image from "next/image";

/** Subtle brass hotel building silhouette anchored to the bottom-right corner of dark bands. */
export function HotelBuildingDecor() {
  return (
    <div
      className="pointer-events-none absolute bottom-0 right-0 hidden w-[280px] lg:block xl:w-[360px] 2xl:w-[440px]"
      aria-hidden="true"
    >
      <Image
        src="/moor-final/amenities-building.webp"
        alt="Line drawing of the Manratan Resort building"
        width={626}
        height={426}
        unoptimized
        className="h-auto w-full opacity-[0.08] select-none"
      />
    </div>
  );
}

/** Subtle brass hanging pendant lamps anchored to a top corner of dark bands. */
export function PendantLampsDecor({ side = "right" }: { side?: "left" | "right" }) {
  const posClass =
    side === "left"
      ? "left-6 xl:left-10 2xl:left-14"
      : "right-6 xl:right-10 2xl:right-14";
  return (
    <div
      className={`pointer-events-none absolute top-0 hidden w-[78px] lg:block xl:w-[95px] 2xl:w-[110px] ${posClass}`}
      aria-hidden="true"
    >
      <Image
        src="/moor-final/testimonials-pendant.webp"
        alt="Line drawing of hanging pendant lamps"
        width={168}
        height={457}
        unoptimized
        className="h-auto w-full opacity-[0.14] select-none"
      />
    </div>
  );
}

/** Subtle brass ambient glow, chandelier, and hotel building silhouette for dark amenities bands. */
export default function AmenitiesDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Soft Central Warm Ambient Glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="h-[550px] w-[850px] max-w-full rounded-full blur-[110px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(212,175,106,0.08) 0%, rgba(212,175,106,0.02) 45%, transparent 75%)",
          }}
        />
      </div>

      {/* Top-Left Corner: Luxury Hotel Chandelier */}
      <div className="absolute left-6 top-0 hidden w-[175px] lg:block xl:left-8 xl:w-[215px] 2xl:left-10 2xl:w-[260px]">
        <Image
          src="/moor-final/amenities-chandelier.webp"
          alt="Line drawing of a crystal chandelier"
          width={740}
          height={733}
          unoptimized
          className="h-auto w-full opacity-[0.08] select-none"
        />
      </div>

      {/* Bottom-Right Corner: Hotel Building Silhouette */}
      <HotelBuildingDecor />
    </div>
  );
}
