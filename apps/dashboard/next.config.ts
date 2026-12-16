import type { NextConfig } from "next";

function resolveBasePath() {
  const configured = process.env.NEXT_PUBLIC_BASE_PATH?.trim();
  if (configured) return configured;
  if (process.env.GITHUB_ACTIONS === "true" && process.env.GITHUB_REPOSITORY) {
    const repoName = process.env.GITHUB_REPOSITORY.split("/")[1];
    if (repoName) return `/${repoName}`;
  }
  return "";
}

const basePath = resolveBasePath();

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  // Keep the Next.js indicator off the Mehbub sidebar edge.
  devIndicators: { position: "bottom-right" },
  transpilePackages: [
    "@dechasaejara/react",
    "@dechasaejara/themes",
    "@dechasaejara/brand-egms",
  ],
};

export default nextConfig;
