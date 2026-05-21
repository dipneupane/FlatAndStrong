import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Emit a minimal, self-contained production server under .next/standalone
  // so the Docker image can run with just node + the standalone folder.
  output: "standalone",
};

export default nextConfig;
