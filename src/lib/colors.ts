import { CATS } from "./catalog";
import type { Product } from "./types";

// --- Color-grade thresholds (tune these together) ---
const LIGHT_TIER_MIN = 0.7; // lightness >= this  -> light tier (top of feed)
const DARK_TIER_MAX = 0.32; // lightness <= this  -> dark tier (bottom of feed)
const HUE_WRAP = 300; // hues above this wrap to negative so reds read as warmest

export function hexToHsl(hex: string): { h: number; s: number; l: number } {
  let h = hex.replace("#", "");
  if (h.length === 3)
    h = h
      .split("")
      .map((c) => c + c)
      .join("");
  const r = parseInt(h.slice(0, 2), 16) / 255;
  const g = parseInt(h.slice(2, 4), 16) / 255;
  const b = parseInt(h.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let s = 0,
    hue = 0;
  const d = max - min;
  if (d !== 0) {
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) hue = ((g - b) / d) % 6;
    else if (max === g) hue = (b - r) / d + 2;
    else hue = (r - g) / d + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }
  return { h: hue, s, l };
}

// cool -> warm runs blue(~230) down to red(~0); wrap high hues so red is warmest
function adjHue(h: number): number {
  return h > HUE_WRAP ? h - 360 : h;
}

// ONE ordering function: light tier on top, dark tier at bottom,
// mid tier swept by hue cool -> warm.
export function sortByColor(products: Product[]): Product[] {
  const x = products.map((p) => ({ p, ...hexToHsl(p.hex) }));
  const light = x.filter((o) => o.l >= LIGHT_TIER_MIN).sort((a, b) => b.l - a.l);
  const dark = x.filter((o) => o.l <= DARK_TIER_MAX).sort((a, b) => b.l - a.l);
  const mid = x
    .filter((o) => o.l < LIGHT_TIER_MIN && o.l > DARK_TIER_MAX)
    .sort((a, b) => adjHue(b.h) - adjHue(a.h));
  return [...light, ...mid, ...dark].map((o) => o.p);
}

export function tintOf(hex: string): string {
  return `linear-gradient(155deg, ${hex}26 0%, ${hex}0d 55%, rgba(255,255,255,0) 100%)`;
}

export function catOf(idx: number): "tops" | "bottoms" | "shoes" {
  return CATS[idx % CATS.length];
}
