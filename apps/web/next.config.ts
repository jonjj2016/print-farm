import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: path.join(__dirname, "../../"),
  transpilePackages: [
    "@print-farm/ui-kit",
    "@print-farm/model-viewer",
    "@print-farm/upload-zone",
    "@print-farm/data-table",
    "@print-farm/notifications",
  ],
  webpack(config) {
    // Ensure @ui/* alias imports (from tsconfig paths) are also transpiled
    // by pointing webpack to the same physical source the package name resolves to.
    config.resolve.alias = {
      ...config.resolve.alias,
      "@ui": path.resolve(__dirname, "../../packages/toolkit/ui-kit/src"),
    };
    return config;
  },
};

export default nextConfig;
