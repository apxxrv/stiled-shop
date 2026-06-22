"use client";

import { useEffect } from "react";
import { asset } from "@/lib/asset";
import { GEN_LOOKS } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import { useMotion } from "@/lib/useMotion";
import GlassNav from "./GlassNav";
import HomeFeed from "./HomeFeed";
import ProductModal from "./ProductModal";
import TrialRoom from "./TrialRoom";
import Wishlist from "./Wishlist";

export default function App() {
  const view = useStore((s) => s.view);
  const lenisRef = useMotion();

  // Reset scroll on view changes (Lenis-aware).
  useEffect(() => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
      lenis.resize();
    } else {
      window.scrollTo(0, 0);
    }
  }, [view, lenisRef]);

  // Pause/resume smooth scroll while the modal is open.
  const modalOpen = useStore((s) => s.modalOpen);
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (modalOpen) lenis.stop();
    else lenis.start();
  }, [modalOpen, lenisRef]);

  // Preload generated try-on looks.
  useEffect(() => {
    GEN_LOOKS.forEach((src) => {
      const img = new window.Image();
      img.src = asset(src);
    });
  }, []);

  return (
    <div style={{ background: "#FFFFFF", color: "#111111", minHeight: "100vh", position: "relative" }}>
      {view === "home" && <HomeFeed />}
      {view === "wishlist" && <Wishlist />}
      {view === "trial" && <TrialRoom />}
      <ProductModal />
      <GlassNav />
    </div>
  );
}
