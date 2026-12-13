import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Seconds the browser reuses a visited page, so going back to a tab is instant.
    // Anything that changes data must call router.refresh(), which clears this.
    staleTimes: { dynamic: 180 },
  },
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
