import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit a fully static site into `out/` — no Node runtime needed at serve time.
  output: "export",
  // Emit `/about/index.html` instead of `/about.html`, so every route resolves on
  // any static file server (python http.server, nginx, Cloudflare Pages, …).
  trailingSlash: true,
  // The default next/image loader needs a server; static export can't use it.
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
