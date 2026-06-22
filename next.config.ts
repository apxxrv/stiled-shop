import path from "node:path";
import type { NextConfig } from "next";

// Repo subpath for GitHub Pages (https://<user>.github.io/<repo>/).
// Empty for local dev and root-domain hosts. The CI workflow sets
// NEXT_PUBLIC_BASE_PATH=/stiled-shop for the production export.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Emit a fully static site to `out/` — no Node server needed (GitHub Pages).
  output: "export",
  basePath: basePath || undefined,
  images: {
    // next/image optimization needs a server; disable for static export.
    unoptimized: true,
  },
  // GitHub Pages serves /foo as /foo/index.html — emit trailing-slash dirs.
  trailingSlash: true,
  // Pin the workspace root to this project (multiple lockfiles exist on the machine).
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
