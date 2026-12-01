import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@dechasaejara/react",
    "@dechasaejara/themes",
    "@dechasaejara/brand-client-alpha",
  ],
};

export default nextConfig;
