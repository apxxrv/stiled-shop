# STILED · Trial Room

The STILED design, rebuilt as a production web app. Originally a Claude design
artifact (a `.dc.html` running on a proprietary `<x-dc>` / `DCLogic` React
runtime), now a clean, deployable Next.js application.

## Stack

| Layer        | Choice                | Why |
|--------------|-----------------------|-----|
| Framework    | **Next.js 16.2** (App Router, Turbopack) | Current stable; React 19, image optimization, one-command Vercel deploy. |
| Language     | **TypeScript 5**      | Typed catalog, store, and component props. |
| Styling      | **Tailwind CSS v4**   | Current stable engine. Bespoke pixel-exact styling is kept as inline styles (the design is highly custom); Tailwind drives the base layer + globals. |
| State        | **Zustand 5**         | The app is almost entirely cross-cutting client state (view, modal, drag sheet, scan/generate flows) — Zustand models this far more cleanly than prop drilling. |
| Motion       | **GSAP 3 + ScrollTrigger + Lenis** | Same motion stack as the original design (scroll-reveal, fish-eye focus, smooth scroll), loaded as npm modules instead of CDN scripts. |

## Run

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm run start   # production
```

## Structure

```
src/
  app/
    layout.tsx          Root layout, Inter font via next/font
    page.tsx            Server component → renders <App/>
    globals.css         Base styles, scrollbars, @keyframes (scan/reveal/pulse)
  components/
    App.tsx             Client root: view switching, motion + modal wiring
    HomeFeed.tsx        Colour-graded 3-column feed
    Wishlist.tsx        Saved-pieces grid / empty state
    TrialRoom.tsx       Mirror preview, bottom sheet, rails, scan + generate
    ProductModal.tsx    Floating product detail card
    GlassNav.tsx        Fixed glass bottom navigation
    Tile.tsx            Shared feed/wishlist tile (fish-eye + remove)
    icons.tsx           Inline SVG icon set
  lib/
    store.ts            Zustand store: all state + actions + timers
    catalog.ts          Product catalogue, swatches, asset paths
    colors.ts           hex→HSL, colour-grade sort, tint helper
    useMotion.ts        Lenis + GSAP ticker, fish-eye, scroll-reveal, infinite scroll
    useTrialSheet.ts    Bottom-sheet drag/snap mechanics + rail center-focus
    types.ts            Shared types
public/
  uploads/  generated/  Product imagery and generated try-on looks
```

## Live demo (GitHub Pages)

Deployed at **https://apxxrv.github.io/stiled-shop/**

Every push to `main` rebuilds and republishes via
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) — a static export
(`output: "export"`) served straight from GitHub Pages (the app is fully
client-side, so no server is needed).

**One-time setup** (already done after the first push, but for reference): in the
GitHub repo, go to **Settings → Pages → Build and deployment → Source** and
choose **GitHub Actions**.

The site is served under the `/stiled-shop` subpath, so the build sets
`NEXT_PUBLIC_BASE_PATH=/stiled-shop`. Asset URLs interpolated into CSS
`url(...)` / `new Image()` are routed through [`src/lib/asset.ts`](src/lib/asset.ts)
so they resolve correctly under that subpath. If you rename the repo, update the
env var in the workflow to match.

## Notes

- The "AI try-on" and wardrobe "scan / background removal" are front-end
  simulations (as in the source design): they animate, then swap in the
  pre-rendered images under `public/generated/`. Wire `startGenerate` /
  `startScan` in `src/lib/store.ts` to a real backend to make them live.
- No CDN dependencies at runtime — fonts are self-hosted by `next/font` and
  the motion libraries are bundled.
