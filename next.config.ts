import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server (.next/standalone/server.js) for cPanel "Setup Node.js App" — see DEPLOY.md
  output: "standalone",
  // pages from the original mock-up that had no real content behind them
  async redirects() {
    return ["/film-score", "/studio-tech", "/live"].map((source) => ({ source, destination: "/contact", permanent: false }));
  },
};
export default nextConfig;
