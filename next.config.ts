import type { NextConfig } from "next";

const preferred = (lang: string) => ({
  source: "/",
  has: [{ type: "header" as const, key: "accept-language", value: `${lang}.*` }],
  destination: `/${lang}`,
  permanent: false,
});

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 80] },
  async redirects() {
    return [
      preferred("ka"),
      preferred("ru"),
      { source: "/", destination: "/en", permanent: false },
      // Addresses the previous site already published.
      { source: "/privacy-policy", destination: "/en/privacy-policy", permanent: true },
      { source: "/terms-of-service", destination: "/en/terms-of-service", permanent: true },
    ];
  },
};

export default nextConfig;
