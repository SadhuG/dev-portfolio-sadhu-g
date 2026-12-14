import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

// Lets phones and other computers reach the dev server through this machine's
// own network addresses (home Wi-Fi, Tailscale). Exact addresses only: Next
// treats wildcards as hostname labels, so "192.168.*.*" would also match
// unrelated domains. Has no effect on the production site.
const ownAddresses = Object.values(networkInterfaces())
  .flat()
  .filter((n) => n && n.family === "IPv4" && !n.internal)
  .map((n) => n!.address);

const nextConfig: NextConfig = {
  allowedDevOrigins: ownAddresses,
};

export default nextConfig;
