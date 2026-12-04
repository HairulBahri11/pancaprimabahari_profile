import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev only: allow opening `next dev` via the machine's LAN/VPN address
  // (otherwise Next blocks the JS chunks and no button works after hydration).
  allowedDevOrigins: ["100.65.17.74"],
};

export default nextConfig;
