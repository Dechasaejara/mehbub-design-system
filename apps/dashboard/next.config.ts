import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  transpilePackages: [
    "@dechasaejara/react",
    "@dechasaejara/themes",
    "@dechasaejara/brand-client-alpha",
    "@dechasaejara/brand-client-beta",
  ],
};

export default nextConfig;
