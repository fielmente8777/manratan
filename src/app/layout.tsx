import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./style.scss";
import { WebProvider } from "@/context-api/WebContext";
import PopUpForm from "@/components/pop-up/PopUpForm";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Chrome from "@/components/site/Chrome";
import ScrollReveal from "@/components/site/ScrollReveal";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import { site } from "@/data/site";
import { pageOpenGraph } from "@/data/seo";
import Script from "next/script";

// Display faces subset to Latin and served as WOFF2 (was ~450 KB of TTF/OTF).
const ivyOra = localFont({
  src: "../../public/fonts/IvyOraDisplay-Regular.woff2",
  variable: "--font-ivyora",
  display: "swap",
});
const goldenHopes = localFont({
  src: "../../public/fonts/GoldenHopes_PERSONAL_USE_ONLY.woff2",
  variable: "--font-golden-hopes",
  display: "swap",
});

// Self-hosted (no request to Google Fonts): Montserrat for the site, DM Sans for the ad landing page.
const montserrat = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource-variable/montserrat/files/montserrat-latin-ext-wght-normal.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-montserrat",
  display: "swap",
});
const dmSans = localFont({
  src: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--font-dmsans",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Manratan Resort, Narsinghgarh",
    template: "%s | Manratan Resort",
  },
  description:
    "Manratan Resort, where every heart finds its gem. 65 rooms and suites in Narsinghgarh, the Mini Kashmir of Malwa: Swadika pure vegetarian restaurant, the Blue Diamond pool, banquet halls and wedding lawns.",
  openGraph: pageOpenGraph("/"),
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  // Search Console "HTML tag" verification for https://manratanresort.com/
  // (property added 8 Dec 2026 under internfielmente@gmail.com). Keep it in place
  // after verifying, or the property loses verification.
  verification: {
    google:
      process.env.GOOGLE_SITE_VERIFICATION ||
      "M7bKDfL31UaUP4-k9_R1-Q5KlLedAmORVHfoZaHcTC8",
  },
};

export const viewport: Viewport = { themeColor: "#221811" };

const hotelSchema = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  "@id": `${site.url}/#hotel`,
  name: "Manratan Resort",
  slogan: site.tagline,
  url: site.url,
  image: [
    `${site.url}/media/facade-dusk.webp`,
    `${site.url}/media/pool-dusk.webp`,
    `${site.url}/media/suite-1.webp`,
  ],
  description:
    "Resort in Narsinghgarh, Madhya Pradesh, the Mini Kashmir of Malwa, with 65 rooms and suites, a pure vegetarian restaurant, an outdoor swimming pool, a Pooja Room, a Parlour Room, banquet halls and wedding lawns.",
  telephone: site.contact.phone[0],
  // Map pin for NH-46, Biaora Road. Confirm against the Google Business Profile pin.
  geo: {
    "@type": "GeoCoordinates",
    latitude: 23.7304372,
    longitude: 77.0834227,
  },
  hasMap: site.contact.mapUrl,
  logo: `${site.url}/images/nav.png`,
  containedInPlace: { "@type": "City", name: "Narsinghgarh" },
  email: site.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "NH-46, Biaora Road",
    addressLocality: "Narsinghgarh",
    addressRegion: "Madhya Pradesh",
    postalCode: "465669",
    addressCountry: "IN",
  },
  numberOfRooms: 65,
  checkinTime: "14:00",
  checkoutTime: "11:00",
  amenityFeature: [
    {
      "@type": "LocationFeatureSpecification",
      name: "Outdoor swimming pool",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Restaurant",
      value: true,
    },
    { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
    {
      "@type": "LocationFeatureSpecification",
      name: "Pooja Room",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Parlour Room",
      value: true,
    },
    { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
    {
      "@type": "LocationFeatureSpecification",
      name: "Banquet hall",
      value: true,
    },
  ],
  // servesCuisine isn't a Hotel property, so the restaurant is described as a place inside the hotel.
  containsPlace: {
    "@type": "Restaurant",
    name: "Swadika",
    servesCuisine: ["Vegetarian", "Indian", "Multi-cuisine"],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: "Manratan Resort",
  url: site.url,
  inLanguage: "en-IN",
  publisher: { "@id": `${site.url}/#hotel` },
  // SearchAction as given in the SEO sheet ("Schema Code" tab).
  potentialAction: {
    "@type": "SearchAction",
    target: "https://manratanresort.com/our-story{search_term_string}https://manratanresort.com/rooms-&-suites",
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${montserrat.variable} ${dmSans.variable} ${ivyOra.variable} ${goldenHopes.variable} h-full antialiased`}
    >
      <head>
        {/* Site-wide structured data, in the head so every checker and crawler finds it. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([hotelSchema, websiteSchema]),
          }}
        />
        {/* Google Analytics 4 */}
        <Script id="ga4-config" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-9NCN87DKXM');`}
        </Script>
        <Script
          id="ga4-library"
          src="https://www.googletagmanager.com/gtag/js?id=G-9NCN87DKXM"
          strategy="afterInteractive"
        />

        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PLXPTMJ8');`}
        </Script>
      </head>
      <body className="site-body min-h-full flex flex-col">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PLXPTMJ8"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <WebProvider>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-stone focus:px-4 focus:py-2 focus:text-ink"
          >
            Skip to content
          </a>
          <Chrome>
            <Header />
          </Chrome>
          <ScrollReveal />
          <div id="content" className="flex-1">
            {children}
          </div>
          <Chrome>
            <Footer />
          </Chrome>
          <PopUpForm />
        </WebProvider>
        <GoogleAnalytics />
        {/* <Script id="eazbot-config" strategy="afterInteractive">
          {`
      window.eazbotConfig = {
        ndid: "320cfd62-e2b9-4fbc-848d-94942b9f03b2",
        hid: "47312176",
      };
    `}
        </Script> */}
        {/* <Script */}
        {/* id="eazbot-widget" */}
        {/* src="https://cb-script.dyq28lyxrazm2.amplifyapp.com/widget/lead-chatbot.js" */}
        {/* strategy="afterInteractive" */}
        {/* /> */}
      </body>
    </html>
  );
}
