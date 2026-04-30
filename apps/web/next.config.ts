import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  output: "standalone",
  // Tell Next.js file tracer the monorepo root so it can find pnpm's hoisted node_modules
  outputFileTracingRoot: path.join(__dirname, "../../"),
  transpilePackages: [
    "@print-farm/ui-kit",
    "@print-farm/model-viewer",
    "@print-farm/upload-zone",
    "@print-farm/data-table",
    "@print-farm/notifications",
  ],
};

export default nextConfig;
