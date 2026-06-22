"use client";

import { PRODUCTS } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import Tile from "./Tile";

export default function Wishlist() {
  const saved = useStore((s) => s.saved);
  const openModal = useStore((s) => s.openModal);
  const removeFromWishlist = useStore((s) => s.removeFromWishlist);

  const items = PRODUCTS.filter((p) => saved.includes(p.id));

  if (!items.length) {
    return (
      <main style={{ minHeight: "100vh" }}>
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26 }}>
          <div style={{ width: 48, height: 1, background: "#e3e1dc" }} />
          <div style={{ fontSize: 12, letterSpacing: "0.16em", color: "#bdbab5", fontWeight: 300 }}>No saved pieces yet.</div>
        </div>
      </main>
    );
  }

  const label = items.length === 1 ? "1 saved piece" : `${items.length} saved pieces`;

  return (
    <main style={{ minHeight: "100vh" }}>
      <header style={{ height: "44vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24 }}>
        <div style={{ fontSize: 13, letterSpacing: "0.42em", textTransform: "uppercase", fontWeight: 400 }}>wishlist</div>
        <div style={{ fontSize: 12, letterSpacing: "0.14em", color: "#9a9a9a", fontWeight: 300 }}>{label}</div>
      </header>
      <div style={{ maxWidth: 880, margin: "0 auto", padding: "0 clamp(16px,3vw,52px) 200px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(7px,1vw,15px)" }}>
        {items.map((p, i) => (
          <Tile
            key={p.id}
            product={p}
            col={i % 2}
            onOpen={() => openModal(p)}
            onRemove={() => removeFromWishlist(p.id)}
          />
        ))}
      </div>
    </main>
  );
}
