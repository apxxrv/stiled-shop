// Prefix for static assets. Empty in dev / on a root domain; set to the repo
// subpath (e.g. "/stiled-shop") when deployed to GitHub Pages. Kept in sync
// with `basePath` in next.config.ts via NEXT_PUBLIC_BASE_PATH.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Resolve an absolute-from-root asset path to its deployed URL.
 *
 * Next applies `basePath` to <Link>/<Image>/router automatically, but NOT to
 * raw strings we interpolate into CSS `background-image: url(...)` or feed to
 * `new Image().src`. Those must be prefixed by hand — this helper does that.
 */
export function asset(path: string): string {
  if (!path) return path;
  if (/^(https?:|data:|blob:)/.test(path)) return path; // already absolute / inline
  return BASE_PATH + path;
}
