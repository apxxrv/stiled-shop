"use client";

import { useStore } from "@/lib/store";
import { NavBottoms, NavHeart, NavShoes, NavTops, NavTrial } from "./icons";

export default function GlassNav() {
  const view = useStore((s) => s.view);
  const filter = useStore((s) => s.filter);
  const setFilter = useStore((s) => s.setFilter);
  const setView = useStore((s) => s.setView);

  const onHome = view === "home";

  const btnStyle: React.CSSProperties = {
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 48,
    height: 48,
    borderRadius: 999,
    border: "none",
    background: "none",
    cursor: "pointer",
  };
  const glow: React.CSSProperties = {
    position: "absolute",
    inset: 6,
    borderRadius: 999,
    background: "radial-gradient(circle at 50% 48%, rgba(120,116,110,0.10) 0%, rgba(120,116,110,0) 68%)",
  };
  const iconWrap: React.CSSProperties = { position: "relative", width: 23, height: 23, display: "block" };

  return (
    <nav style={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 40, display: "flex", justifyContent: "center", pointerEvents: "none", paddingBottom: 30 }}>
      <div style={{ pointerEvents: "auto", display: "flex", alignItems: "center", gap: 4, padding: "9px 12px", borderRadius: 999, background: "rgba(255,255,255,0.55)", backdropFilter: "blur(22px) saturate(1.6)", WebkitBackdropFilter: "blur(22px) saturate(1.6)", border: "1px solid rgba(255,255,255,0.75)", boxShadow: "0 10px 34px rgba(17,17,17,0.10), 0 1px 0 rgba(255,255,255,0.7) inset" }}>
        <button onClick={() => setFilter("tops")} title="Tops" style={btnStyle}>
          <span aria-hidden="true" style={glow} />
          <span style={iconWrap}><NavTops fill={onHome && filter === "tops"} /></span>
        </button>
        <button onClick={() => setFilter("bottoms")} title="Trousers" style={btnStyle}>
          <span aria-hidden="true" style={glow} />
          <span style={iconWrap}><NavBottoms fill={onHome && filter === "bottoms"} /></span>
        </button>
        <button onClick={() => setFilter("shoes")} title="Sneakers" style={btnStyle}>
          <span aria-hidden="true" style={glow} />
          <span style={iconWrap}><NavShoes fill={onHome && filter === "shoes"} /></span>
        </button>
        <button onClick={() => setView(view === "wishlist" ? "home" : "wishlist")} title="Wishlist" style={btnStyle}>
          <span aria-hidden="true" style={glow} />
          <span style={iconWrap}><NavHeart fill={view === "wishlist"} /></span>
        </button>
        <button onClick={() => setView(view === "trial" ? "home" : "trial")} title="Trial Room" style={btnStyle}>
          <span aria-hidden="true" style={glow} />
          <span style={iconWrap}><NavTrial fill={view === "trial"} /></span>
        </button>
      </div>
    </nav>
  );
}
