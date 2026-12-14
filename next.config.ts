import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets phones and other computers on the home network (or Tailscale) load
  // the dev server's live-reload files. Has no effect on the production site.
  allowedDevOrigins: ["192.168.*.*", "100.*.*.*"],
};

export default nextConfig;
