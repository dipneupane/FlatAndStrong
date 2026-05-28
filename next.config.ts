import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Emit a minimal, self-contained production server under .next/standalone
  // so the Docker image can run with just node + the standalone folder.
  output: "standalone",
  // Expose mobile App Links verification files at the canonical /.well-known
  // paths required by iOS and Android.
  async rewrites() {
    return [
      {
        source: "/.well-known/apple-app-site-association",
        destination: "/api/well-known/apple-app-site-association",
      },
      {
        source: "/.well-known/assetlinks.json",
        destination: "/api/well-known/assetlinks.json",
      },
    ];
  },
};

export default nextConfig;
