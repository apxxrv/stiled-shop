"use client";

import { PRODUCTS } from "@/lib/catalog";
import { catOf, sortByColor } from "@/lib/colors";
import { useStore } from "@/lib/store";
import Tile from "./Tile";

export default function HomeFeed() {
  const count = useStore((s) => s.count);
  const filter = useStore((s) => s.filter);
  const openModal = useStore((s) => s.openModal);

  let base = filter
    ? PRODUCTS.filter((_, idx) => catOf(idx) === filter)
    : PRODUCTS;
  base = sortByColor(base);

  const feed: { p: (typeof PRODUCTS)[number]; col: number }[] = [];
  if (base.length) {
    for (let i = 0; i < count; i++) {
      feed.push({ p: base[i % base.length], col: i % 3 });
    }
  }
  const cols: (typeof feed)[] = [[], [], []];
  feed.forEach((f) => cols[f.col].push(f));

  const colStyle: React.CSSProperties = {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "clamp(7px,1vw,15px)",
    marginTop: 0,
  };

  return (
    <main style={{ opacity: 1, transition: "opacity 0.5s cubic-bezier(0.16,1,0.3,1)", paddingBottom: 200 }}>
      <header style={{ height: "62vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28 }}>
        <div style={{ fontSize: 13, letterSpacing: "0.42em", textTransform: "uppercase", fontWeight: 400 }}>stiled</div>
        <div style={{ fontSize: 12, letterSpacing: "0.14em", color: "#9a9a9a", fontWeight: 300 }}>stop guessing, start shopping</div>
      </header>

      <div style={{ display: "flex", gap: "clamp(7px,1vw,15px)", maxWidth: 1240, margin: "0 auto", padding: "0 clamp(16px,3vw,52px)", alignItems: "flex-start" }}>
        <div style={colStyle}>
          {cols[0].map((f, i) => (
            <Tile key={`c0-${i}`} product={f.p} col={0} onOpen={() => openModal(f.p)} />
          ))}
        </div>
        <div style={colStyle}>
          <div style={{ width: "100%", aspectRatio: "8/5" }} aria-hidden="true" />
          {cols[1].map((f, i) => (
            <Tile key={`c1-${i}`} product={f.p} col={1} onOpen={() => openModal(f.p)} />
          ))}
        </div>
        <div style={colStyle}>
          {cols[2].map((f, i) => (
            <Tile key={`c2-${i}`} product={f.p} col={2} onOpen={() => openModal(f.p)} />
          ))}
        </div>
      </div>

      <div style={{ height: 140, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: "#dddddd" }}>
        loading more
      </div>
    </main>
  );
}
