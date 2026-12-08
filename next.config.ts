import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 85, 90],
    formats: ["image/avif", "image/webp"],
  },
  async rewrites() {
    return [
      {
        source: "/rooms-&-suites",
        destination: "/accommodation",
      },
      {
        source: "/rooms-%26-suites",
        destination: "/accommodation",
      },
      {
        source: "/rooms-&-suites/:path*",
        destination: "/accommodation/:path*",
      },
      {
        source: "/rooms-%26-suites/:path*",
        destination: "/accommodation/:path*",
      },
      {
        source: "/rooms-and-suites",
        destination: "/accommodation",
      },
      {
        source: "/rooms-and-suites/:path*",
        destination: "/accommodation/:path*",
      },
      {
        source: "/weddings-&-events",
        destination: "/events",
      },
      {
        source: "/weddings-%26-events",
        destination: "/events",
      },
      {
        source: "/weddings-&-events/:path*",
        destination: "/events/:path*",
      },
      {
        source: "/weddings-%26-events/:path*",
        destination: "/events/:path*",
      },
      {
        source: "/weddings-and-events",
        destination: "/events",
      },
      {
        source: "/weddings-and-events/:path*",
        destination: "/events/:path*",
      },
      {
        source: "/contact-us",
        destination: "/contactus",
      },
      {
        source: "/contact-us/:path*",
        destination: "/contactus/:path*",
      },
      {
        source: "/journal",
        destination: "/blogs",
      },
      {
        source: "/journal/:path*",
        destination: "/blogs/:path*",
      },
      {
        source: "/jounal",
        destination: "/blogs",
      },
      {
        source: "/jounal/:path*",
        destination: "/blogs/:path*",
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/blogs",
        destination: "/journal",
        permanent: true,
      },
      {
        source: "/blogs/:path*",
        destination: "/journal/:path*",
        permanent: true,
      },
      {
        source: "/jounal",
        destination: "/journal",
        permanent: true,
      },
      {
        source: "/jounal/:path*",
        destination: "/journal/:path*",
        permanent: true,
      },
      {
        source: "/contactus",
        destination: "/contact-us",
        permanent: true,
      },
      {
        source: "/contactus/:path*",
        destination: "/contact-us/:path*",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/contact-us",
        permanent: true,
      },
      {
        source: "/events",
        destination: "/weddings-&-events",
        permanent: true,
      },
      {
        source: "/events/:path*",
        destination: "/weddings-&-events/:path*",
        permanent: true,
      },
      {
        source: "/wedding",
        destination: "/weddings-&-events",
        permanent: true,
      },
      {
        source: "/accommodation",
        destination: "/rooms-&-suites",
        permanent: true,
      },
      {
        source: "/accommodation/:path*",
        destination: "/rooms-&-suites/:path*",
        permanent: true,
      },
      {
        source: "/rooms",
        destination: "/rooms-&-suites",
        permanent: true,
      },
      {
        source: "/rooms/:path*",
        destination: "/rooms-&-suites/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // The *.vercel.app copies (e.g. manratan-olive.vercel.app and branch previews)
        // serve the same pages as manratanresort.com. Keep them out of Google.
        source: "/:path*",
        has: [{ type: "host", value: "(?<vercelHost>.*)\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
