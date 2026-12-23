import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
  // Short, conventional URLs for the mandatory pages (payment-gateway reviewers often type these).
  async redirects() {
    const aliases: Record<string, string> = {
      "terms-and-conditions": "policies/terms-of-use",
      "terms": "policies/terms-of-use",
      "privacy-policy": "policies/privacy-policy",
      "refund-policy": "policies/refund-cancellation-policy",
      "cancellation-policy": "policies/refund-cancellation-policy",
      "refund-and-cancellation-policy": "policies/refund-cancellation-policy",
      "return-policy": "policies/replacement-return-policy",
      "shipping-policy": "policies/shipping-delivery-policy",
      "pricing-policy": "policies/pricing-mrp-policy",
      "about-us": "about",
      "contact-us": "contact",
    };
    return Object.entries(aliases).flatMap(([from, to]) => [
      { source: `/${from}`, destination: `/en/${to}`, permanent: false },
      { source: `/:locale(en|hi)/${from}`, destination: `/:locale/${to}`, permanent: false },
    ]);
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default withNextIntl(nextConfig);
