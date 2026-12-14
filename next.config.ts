import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Builds plain files into /out for static hosting. Redirects live in public/_redirects. */
  output: "export",
  images: { unoptimized: true },
  /* Lets a phone on the same Wi-Fi run the dev site. Has no effect on the live site. */
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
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
