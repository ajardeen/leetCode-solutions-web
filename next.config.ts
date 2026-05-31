// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      // Tell Turbopack to parse .txt/.md using raw-loader and output it as standard JS strings
      "*.txt": {
        loaders: ["raw-loader"],
        as: "*.js",
      },
      "*.md": {
        loaders: ["raw-loader"],
        as: "*.js",
      },
    },
  },
  webpack: (config) => {
    // Keep this fallback structure active for standard production builds
    config.module.rules.push({
      test: /\.(txt|md)$/,
      type: "asset/source",
    });

    return config;
  },
};

export default nextConfig;