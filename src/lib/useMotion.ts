"use client";

import { useEffect, useRef } from "react";
import { useStore } from "./store";

// --- Fish-eye lens focus (the ONE knob to tune strength) ---
const FISHEYE_SCALE_MIN = 0.92; // scale of tiles at the viewport edges
const FISHEYE_OPACITY_MIN = 0.7; // opacity of tiles at the viewport edges
const FISHEYE_INTENSITY = 1.0; // 0 = flat list, 1 = full lens focus
const FISHEYE_HOVER_SCALE = 1.04; // a hovered tile locks fully into focus
const FISHEYE_LERP = 0.14; // per-frame easing toward the target (expo-out feel)

type FishTile = HTMLElement & { _hover?: boolean; _cs?: number; _co?: number };
type RevealEl = HTMLElement & { _st?: boolean };

interface LenisInstance {
  raf: (t: number) => void;
  on: (ev: string, cb: () => void) => void;
  scroll: number;
  limit: number;
  resize: () => void;
  scrollTo: (target: number, opts?: { immediate?: boolean }) => void;
  stop: () => void;
  start: () => void;
  destroy: () => void;
}

/**
 * Drives the home-feed motion stack: Lenis smooth scroll, a single GSAP ticker
 * that runs both Lenis and the per-frame fish-eye focus pass, scroll-reveal of
 * cards, and infinite-scroll appending. Mirrors the original DCLogic behaviour.
 */
export function useMotion() {
  const lenisRef = useRef<LenisInstance | null>(null);
  const reduceRef = useRef(false);
  const appendingRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    let rafCb: ((t: number) => void) | null = null;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    reduceRef.current = reduce;

    function fishTick() {
      if (reduceRef.current) return;
      const tiles = document.querySelectorAll<FishTile>("[data-fisheye]");
      if (!tiles.length) return;
      const vh = window.innerHeight;
      const vpC = vh / 2;
      tiles.forEach((inner) => {
        const tile = inner.parentElement;
        if (!tile || !tile.isConnected) return;
        const r = tile.getBoundingClientRect();
        if (r.height === 0 || r.bottom < -240 || r.top > vh + 240) return;
        const center = r.top + r.height / 2;
        let ratio = Math.min(Math.abs(center - vpC) / (vh * 0.5), 1);
        ratio = ratio * ratio * (3 - 2 * ratio); // smoothstep falloff
        let ts: number, to: number;
        if (inner._hover) {
          ts = FISHEYE_HOVER_SCALE;
          to = 1;
        } else {
          ts = 1 - (1 - FISHEYE_SCALE_MIN) * ratio * FISHEYE_INTENSITY;
          to = 1 - (1 - FISHEYE_OPACITY_MIN) * ratio * FISHEYE_INTENSITY;
        }
        if (inner._cs === undefined) {
          inner._cs = ts;
          inner._co = to;
        }
        inner._cs += (ts - inner._cs) * FISHEYE_LERP;
        inner._co = (inner._co ?? to) + (to - (inner._co ?? to)) * FISHEYE_LERP;
        inner.style.transform = `scale(${inner._cs.toFixed(4)})`;
        inner.style.opacity = inner._co.toFixed(3);
      });
    }

    function reveal() {
      const gsap = window.gsap;
      const ST = window.ScrollTrigger;
      if (!gsap || !ST) return;
      (gsap.utils.toArray("[data-card]") as RevealEl[]).forEach((el: RevealEl) => {
        if (el._st) return;
        el._st = true;
        if (reduceRef.current) return;
        const col = parseInt(el.getAttribute("data-col") || "0", 10) || 0;
        gsap.set(el, { y: 40, opacity: 0 });
        ST.create({
          trigger: el,
          start: "top 85%",
          once: true,
          onEnter: () =>
            gsap.to(el, { y: 0, opacity: 1, duration: 1.05, delay: col * 0.08, ease: "expo.out" }),
        });
      });
      ST.refresh();
      fishTick();
    }

    function onScroll(pos: number, limit: number) {
      const s = useStore.getState();
      if (s.view !== "home" || appendingRef.current) return;
      if (pos > limit - 1600) {
        appendingRef.current = true;
        s.appendFeed();
        if (lenisRef.current) lenisRef.current.resize();
        requestAnimationFrame(() => {
          reveal();
          setTimeout(() => {
            appendingRef.current = false;
          }, 250);
        });
      }
    }

    async function init() {
      const [{ default: Lenis }, gsapMod, stMod] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      const gsap = gsapMod.gsap || gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger || stMod.default;
      window.gsap = gsap;
      window.ScrollTrigger = ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      if (!reduce) {
        const lenis = new Lenis({ lerp: 0.09, smoothWheel: true }) as unknown as LenisInstance;
        lenisRef.current = lenis;
        lenis.on("scroll", () => {
          ScrollTrigger.update();
          onScroll(lenis.scroll, lenis.limit);
        });
        rafCb = (t: number) => {
          lenis.raf(t * 1000);
          fishTick();
        };
        gsap.ticker.add(rafCb);
        gsap.ticker.lagSmoothing(0);
        fishTick();
      } else {
        window.addEventListener("scroll", () =>
          onScroll(window.scrollY, document.documentElement.scrollHeight - window.innerHeight)
        );
      }
      requestAnimationFrame(() => reveal());
    }

    init();

    // Re-run reveal/fish whenever the feed view or item count changes.
    const unsub = useStore.subscribe(() => {
      requestAnimationFrame(() => {
        reveal();
        fishTick();
      });
    });

    return () => {
      cancelled = true;
      unsub();
      if (window.gsap && rafCb) window.gsap.ticker.remove(rafCb);
      if (lenisRef.current) lenisRef.current.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return lenisRef;
}
