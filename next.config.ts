import type { NextConfig } from "next";

const LOCALE_SEGMENT = ":lang(en|de|fr|es|it|nl|pt|sv|da|fi|pl|cs|sk|hu|ro|bg|el|hr|sl|lt|lv|et|ru|uk|fa|tr)";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  // Cap in-memory ISR/page cache to 16 MiB so the 1,985+ prerendered localized
  // pages are served from .next on disk instead of inflating Node RSS inside
  // the 900M systemd cgroup ceiling.
  cacheMaxMemorySize: 16 * 1024 * 1024,
  experimental: {
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 750, 828, 1080, 1200, 1600, 1920],
    imageSizes: [32, 48, 64, 80, 96, 128, 256, 384],
    qualities: [60, 70, 72, 75, 85],
    minimumCacheTTL: 2678400,
  },
  async rewrites() {
    return [
      {
        source: "/images/6u-battery-kit/:path*",
        destination: "/images/6u-kit/:path*",
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/applications",
        destination: "/commercial-energy-storage",
        statusCode: 301,
      },
      {
        source: `/${LOCALE_SEGMENT}/applications`,
        destination: "/commercial-energy-storage",
        statusCode: 301,
      },
      {
        source: "/guides",
        destination: "/news",
        statusCode: 301,
      },
      {
        source: `/${LOCALE_SEGMENT}/guides`,
        destination: "/news",
        statusCode: 301,
      },
      {
        source: "/solutions",
        destination: "/commercial-energy-storage",
        statusCode: 301,
      },
      {
        source: `/${LOCALE_SEGMENT}/solutions`,
        destination: "/commercial-energy-storage",
        statusCode: 301,
      },
      {
        source: "/quote-preparation",
        destination: "/shipping-quote",
        statusCode: 301,
      },
      {
        source: `/${LOCALE_SEGMENT}/quote-preparation`,
        destination: "/shipping-quote",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(self \"https://www.paypal.com\")",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/downloads/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/downloads/:path+.:ext(pdf|docx|doc|xlsx|xls|pptx|ppt|zip|rar|7z)",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
