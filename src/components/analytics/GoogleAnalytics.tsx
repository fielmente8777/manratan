import Script from "next/script";

/**
 * Google Analytics 4: account "Manratan Resort", property manratanresort.com
 * (created 8 Dec 2026 under internfielmente@gmail.com).
 * NEXT_PUBLIC_GA_MEASUREMENT_ID overrides the ID if it is ever changed.
 *
 * Loads only in production builds, and on Vercel only for the Production
 * deployment, so local runs and branch previews don't pollute the reports.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-EBP3WL6F74";
const isLive =
  process.env.NODE_ENV === "production" && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");

export default function GoogleAnalytics() {
  if (!isLive || !/^G-[A-Z0-9]+$/.test(GA_ID)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
    </>
  );
}
