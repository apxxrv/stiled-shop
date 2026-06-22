"use client";

import { useCallback, useEffect, useRef } from "react";
import { useStore } from "./store";
import type { SheetState } from "./types";

type RailEl = HTMLElement & { _bound?: boolean; _raf?: number };

interface Snaps {
  peek: number;
  std: number;
  deep: number;
}

/**
 * Imperative controller for the Trial Room bottom sheet: snap mechanics
 * (peek / std / deep), pointer-drag with momentum, wheel-to-grow, rail
 * center-focus selection, and the preview scale coupling. Mirrors the
 * original DCLogic sheet logic but driven from refs + the Zustand store.
 */
export function useTrialSheet() {
  const outfitRef = useRef<Record<string, string>>({});
  const snapsRef = useRef<Snaps | null>(null);
  const sheetHRef = useRef<number>(0);
  const draggingRef = useRef(false);
  const wheelLockRef = useRef(0);

  // drag scratch
  const startPY = useRef(0);
  const startH = useRef(0);
  const vel = useRef(0);
  const lastPY = useRef(0);
  const lastT = useRef(0);
  const moveHandler = useRef<((e: PointerEvent) => void) | null>(null);
  const upHandler = useRef<((e: PointerEvent) => void) | null>(null);

  const computeSnaps = useCallback((): Snaps => {
    const H = window.innerHeight;
    return { peek: Math.round(H * 0.3), std: Math.round(H * 0.54), deep: Math.round(H * 0.78) };
  }, []);

  const applySheet = useCallback((h: number, animate: boolean) => {
    const sheet = document.querySelector<HTMLElement>("[data-trial-sheet]");
    if (!sheet) return;
    sheetHRef.current = h;
    const ease = "cubic-bezier(0.16,1,0.3,1)";
    sheet.style.transition = animate ? `height 0.6s ${ease}` : "none";
    sheet.style.height = h + "px";
    const prev = document.querySelector<HTMLElement>("[data-trial-preview]");
    if (prev) {
      const sn = snapsRef.current || computeSnaps();
      let t = (h - sn.peek) / (sn.deep - sn.peek);
      t = Math.max(0, Math.min(1, t));
      const scale = 1 - 0.46 * t;
      const op = 1 - 0.16 * t;
      prev.style.transition = animate ? `transform 0.6s ${ease}, opacity 0.6s ${ease}` : "none";
      prev.style.transform = `scale(${scale.toFixed(4)})`;
      prev.style.opacity = op.toFixed(3);
    }
  }, [computeSnaps]);

  const updateScrollLock = useCallback(() => {
    const area = document.querySelector<HTMLElement>("[data-trial-scroll]");
    if (area) area.style.overflowY = useStore.getState().sheetState === "deep" ? "auto" : "hidden";
  }, []);

  const updateRail = useCallback((rail: HTMLElement) => {
    const items = rail.querySelectorAll<HTMLElement>("[data-railitem]");
    if (!items.length) return;
    const rc = rail.getBoundingClientRect();
    const cx = rc.left + rc.width / 2;
    let best: HTMLElement | null = null;
    let bestD = Infinity;
    items.forEach((it) => {
      const r = it.getBoundingClientRect();
      const ic = r.left + r.width / 2;
      const d = Math.abs(ic - cx);
      let n = Math.min(d / (rc.width / 2), 1);
      n = n * n * (3 - 2 * n); // smoothstep
      const card = it.firstElementChild as HTMLElement;
      card.style.transform = `scale(${(1.1 - 0.28 * n).toFixed(3)})`;
      card.style.opacity = (1 - 0.46 * n).toFixed(3);
      if (d < bestD) {
        bestD = d;
        best = it;
      }
    });
    items.forEach((it) => {
      const card = it.firstElementChild as HTMLElement;
      if (it === best) {
        card.style.outline = "2px solid #111111";
        card.style.outlineOffset = "-2px";
        card.style.boxShadow = "0 12px 28px rgba(17,17,17,0.18)";
        card.style.zIndex = "2";
      } else {
        card.style.outline = "2px solid transparent";
        card.style.boxShadow = "none";
        card.style.zIndex = "1";
      }
    });
    if (best) {
      const b = best as HTMLElement;
      const cat = b.getAttribute("data-cat") || "";
      const id = b.getAttribute("data-id") || "";
      if (outfitRef.current[cat] !== id) {
        outfitRef.current[cat] = id;
        useStore.getState().markGenStale();
      }
    }
  }, []);

  const centerRails = useCallback(() => {
    document.querySelectorAll<HTMLElement>("[data-rail]").forEach((rail) => {
      const items = rail.querySelectorAll<HTMLElement>("[data-railitem]");
      if (!items.length) return;
      const cat = items[0].getAttribute("data-cat") || "";
      let idx = Math.floor(items.length / 2);
      if (outfitRef.current[cat]) {
        const arr = Array.from(items);
        const f = arr.findIndex((it) => it.getAttribute("data-id") === outfitRef.current[cat]);
        if (f >= 0) idx = f;
      }
      const it = items[idx];
      rail.scrollLeft = Math.max(0, it.offsetLeft - (rail.clientWidth - it.clientWidth) / 2);
      updateRail(rail);
    });
  }, [updateRail]);

  const bindRails = useCallback(() => {
    document.querySelectorAll<RailEl>("[data-rail]").forEach((rail) => {
      if (rail._bound) return;
      rail._bound = true;
      rail.addEventListener(
        "scroll",
        () => {
          if (rail._raf) return;
          rail._raf = requestAnimationFrame(() => {
            rail._raf = 0;
            updateRail(rail);
          });
        },
        { passive: true }
      );
    });
  }, [updateRail]);

  const snapTo = useCallback((name: SheetState) => {
    const sn = snapsRef.current || computeSnaps();
    applySheet(sn[name], true);
    const cur = useStore.getState().sheetState;
    if (cur !== name) useStore.getState().setSheetState(name);
    updateScrollLock();
  }, [applySheet, computeSnaps, updateScrollLock]);

  const onSheetRelease = useCallback(() => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (moveHandler.current) window.removeEventListener("pointermove", moveHandler.current);
    if (upHandler.current) {
      window.removeEventListener("pointerup", upHandler.current);
      window.removeEventListener("pointercancel", upHandler.current);
    }
    document.body.style.userSelect = "";
    const sn = snapsRef.current!;
    const projected = sheetHRef.current + vel.current * 150;
    const arr: [SheetState, number][] = [["peek", sn.peek], ["std", sn.std], ["deep", sn.deep]];
    let best = arr[0];
    for (const c of arr) if (Math.abs(c[1] - projected) < Math.abs(best[1] - projected)) best = c;
    snapTo(best[0]);
  }, [snapTo]);

  const onSheetMove = useCallback((e: PointerEvent) => {
    if (!draggingRef.current) return;
    e.preventDefault();
    const now = performance.now();
    const sn = snapsRef.current!;
    let h = startH.current + (startPY.current - e.clientY);
    h = Math.max(sn.peek, Math.min(sn.deep, h)); // hard clamp — no bounce
    const dt = Math.max(1, now - lastT.current);
    vel.current = (lastPY.current - e.clientY) / dt; // up = positive, px/ms
    lastPY.current = e.clientY;
    lastT.current = now;
    applySheet(h, false);
  }, [applySheet]);

  const onSheetGrab = useCallback(
    (e: React.PointerEvent) => {
      if (e.button !== undefined && e.button !== 0) return;
      snapsRef.current = computeSnaps();
      draggingRef.current = true;
      startPY.current = e.clientY;
      startH.current = sheetHRef.current || snapsRef.current[useStore.getState().sheetState];
      vel.current = 0;
      lastPY.current = e.clientY;
      lastT.current = performance.now();
      moveHandler.current = (ev) => onSheetMove(ev);
      upHandler.current = () => onSheetRelease();
      window.addEventListener("pointermove", moveHandler.current, { passive: false });
      window.addEventListener("pointerup", upHandler.current);
      window.addEventListener("pointercancel", upHandler.current);
      document.body.style.userSelect = "none";
    },
    [computeSnaps, onSheetMove, onSheetRelease]
  );

  const stepSheet = useCallback((dir: number) => {
    const now = performance.now();
    if (wheelLockRef.current && now - wheelLockRef.current < 520) return;
    wheelLockRef.current = now;
    const order: SheetState[] = ["peek", "std", "deep"];
    const i = Math.max(0, Math.min(2, order.indexOf(useStore.getState().sheetState) + dir));
    snapTo(order[i]);
  }, [snapTo]);

  // Initialize the sheet once mounted; rebind on tab/scan-driven re-renders.
  const initSheet = useCallback(() => {
    snapsRef.current = computeSnaps();
    const h = snapsRef.current[useStore.getState().sheetState] || snapsRef.current.peek;
    applySheet(h, false);

    const area = document.querySelector<HTMLElement & { _wbound?: boolean }>("[data-trial-scroll]");
    if (area && !area._wbound) {
      area._wbound = true;
      area.addEventListener(
        "wheel",
        (e) => {
          const st = useStore.getState().sheetState;
          if (e.deltaY > 2) {
            if (st !== "deep") {
              e.preventDefault();
              stepSheet(1);
            }
          } else if (e.deltaY < -2) {
            if ((area.scrollTop || 0) <= 0 && st !== "peek") {
              e.preventDefault();
              stepSheet(-1);
            }
          }
        },
        { passive: false }
      );
    }
    bindRails();
    centerRails();
    updateScrollLock();
  }, [applySheet, bindRails, centerRails, computeSnaps, stepSheet, updateScrollLock]);

  // Resize handling
  useEffect(() => {
    const onResize = () => {
      if (useStore.getState().view === "trial" && !draggingRef.current) {
        snapsRef.current = computeSnaps();
        applySheet(snapsRef.current[useStore.getState().sheetState], false);
        centerRails();
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [applySheet, centerRails, computeSnaps]);

  return { onSheetGrab, initSheet, centerRails, bindRails, outfitRef };
}
