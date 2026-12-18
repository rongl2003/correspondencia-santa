import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  allowedDevOrigins: ["192.168.18.195", "localhost", "127.0.0.1"],
  serverExternalPackages: ["@google-cloud/firestore"],
};

export default nextConfig;
