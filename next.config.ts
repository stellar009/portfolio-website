import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  allowedDevOrigins: ["https://preview-chat-60e64e5e-0661-4842-9d92-33260c9166fe.space-z.ai"],
  devIndicators: false,
};

export default nextConfig;
