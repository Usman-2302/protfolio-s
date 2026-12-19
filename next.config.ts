import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // The review lab moved to the real addresses (owner, 2026-12-19: "remove lab from url"); old lab links still land.
  async redirects() {
    return [
      { source: "/lab", destination: "/", permanent: true },
      { source: "/lab/case/:slug", destination: "/work/:slug", permanent: true },
      { source: "/lab/services/:slug", destination: "/services/:slug", permanent: true },
      ...["work", "services", "pricing", "about", "contact", "privacy"].map((p) => ({ source: `/lab/${p}`, destination: `/${p}`, permanent: true })),
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
