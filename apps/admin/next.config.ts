import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@print-farm/ui-kit",
    "@print-farm/model-viewer",
    "@print-farm/upload-zone",
    "@print-farm/data-table",
    "@print-farm/notifications",
  ],
};

export default nextConfig;
