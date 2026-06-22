"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";
import { ACCESSORIES, catMatch, PRODUCTS, SHOES } from "@/lib/catalog";
import { tintOf } from "@/lib/colors";
import { useStore } from "@/lib/store";
import { useTrialSheet } from "@/lib/useTrialSheet";
import type { CategoryKey, Rail, RailItem } from "@/lib/types";
import { BookmarkFill, BookmarkOutline, Lock, PlusScan, PlusThin, ShareIcon } from "./icons";

function buildRails(
  trialTab: "wardrobe" | "saved",
  saved: string[],
  scanned: ReturnType<typeof useStore.getState>["scanned"]
): Rail[] {
  const cats: { key: CategoryKey; label: string }[] = [
    { key: "tops", label: "tops" },
    { key: "bottoms", label: "bottoms" },
    { key: "outerwear", label: "outerwear" },
    { key: "shoes", label: "shoes" },
    { key: "accessories", label: "accessories" },
  ];
  return cats.map((c) => {
    let pool: { id: string; hex: string; color: string; imageUrl?: string }[];
    if (c.key === "shoes") pool = SHOES;
    else if (c.key === "accessories") pool = ACCESSORIES;
    else pool = PRODUCTS.filter((p) => catMatch[c.key as "tops" | "bottoms" | "outerwear"].test(p.title));

    let items = pool;
    if (trialTab === "saved") {
      items =
        c.key === "shoes" || c.key === "accessories"
          ? pool.slice(0, 3)
          : pool.filter((p) => saved.includes(p.id));
    }
    if (!items.length) items = pool.slice(0, 3);

    const poolItems: RailItem[] = items.map((p, i) => ({
      id: p.id || c.key + i,
      tint: tintOf(p.hex),
      bg: p.imageUrl ? `url("${asset(p.imageUrl)}")` : "none",
      bgSize: "cover",
      color: p.color,
    }));
    const scannedItems: RailItem[] = (trialTab === "wardrobe" ? scanned[c.key] || [] : []).map((s) => ({
      id: s.id,
      tint: "none",
      bg: `url("${asset(s.path)}")`,
      bgSize: "contain",
      color: s.color || "",
    }));
    return { cat: c.key, label: c.label, scan: trialTab === "wardrobe", items: [...scannedItems, ...poolItems] };
  });
}

export default function TrialRoom() {
  const photo = useStore((s) => s.photo);
  const trialTab = useStore((s) => s.trialTab);
  const scanned = useStore((s) => s.scanned);
  const saved = useStore((s) => s.saved);
  const scanState = useStore((s) => s.scanState);
  const scanPhoto = useStore((s) => s.scanPhoto);
  const genState = useStore((s) => s.genState);
  const genDone = useStore((s) => s.genDone);
  const genStale = useStore((s) => s.genStale);
  const genImg = useStore((s) => s.genImg);
  const myLooks = useStore((s) => s.myLooks);
  const confirm = useStore((s) => s.confirm);

  const setPhoto = useStore((s) => s.setPhoto);
  const switchTab = useStore((s) => s.switchTab);
  const startScan = useStore((s) => s.startScan);
  const startGenerate = useStore((s) => s.startGenerate);
  const saveLook = useStore((s) => s.saveLook);
  const shareLook = useStore((s) => s.shareLook);

  const { onSheetGrab, initSheet, centerRails, bindRails, outfitRef } = useTrialSheet();
  const scanCatRef = useRef<CategoryKey>("tops");
  const prevScanCountRef = useRef(0);

  // Init the sheet once the trial view is on screen.
  useEffect(() => {
    requestAnimationFrame(() => initSheet());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-center rails when the tab changes.
  useEffect(() => {
    requestAnimationFrame(() => {
      bindRails();
      centerRails();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trialTab]);

  // After a scan adds an item, focus it and re-center.
  useEffect(() => {
    const total = Object.values(scanned).reduce((n, arr) => n + (arr?.length || 0), 0);
    if (total > prevScanCountRef.current) {
      const cat = scanCatRef.current;
      const first = scanned[cat]?.[0];
      if (first) outfitRef.current[cat] = first.id;
      requestAnimationFrame(() => {
        bindRails();
        centerRails();
      });
    }
    prevScanCountRef.current = total;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scanned]);

  const onPhotoPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setPhoto(ev.target?.result as string);
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const onScanClick = (cat: CategoryKey) => {
    scanCatRef.current = cat;
    document.getElementById("trial-scan-input")?.click();
  };

  const onScanPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => startScan(ev.target?.result as string, scanCatRef.current);
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const rails = buildRails(trialTab, saved, scanned);
  const hasPhoto = !!photo;
  const genShown = !!genImg;
  const savedFill = genImg ? myLooks.includes(genImg) : false;

  const genBtnState = genState !== "loading" && genDone && !genStale;
  const genBtnLabel =
    genState === "loading"
      ? "generating your look"
      : genDone && !genStale
        ? "generated"
        : genDone && genStale
          ? "re-generate look"
          : "generate look";

  const tabBtn = (name: "wardrobe" | "saved", label: string) => {
    const on = trialTab === name;
    return (
      <button
        onClick={() => switchTab(name)}
        style={{
          border: "none",
          cursor: "pointer",
          whiteSpace: "nowrap",
          padding: "8px 18px",
          borderRadius: 999,
          fontSize: 9.5,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          fontWeight: 400,
          background: on ? "#111111" : "transparent",
          color: on ? "#ffffff" : "#8a8a8a",
          boxShadow: on ? "0 2px 9px rgba(17,17,17,0.20)" : "none",
          transition: "background 0.35s cubic-bezier(0.16,1,0.3,1), color 0.35s cubic-bezier(0.16,1,0.3,1), box-shadow 0.35s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        {label}
      </button>
    );
  };

  return (
    <main style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
      <header style={{ position: "absolute", left: 0, right: 0, top: 0, zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", gap: 11, padding: "clamp(22px,4.5vh,48px) 0 0", pointerEvents: "none" }}>
        <div style={{ fontSize: 13, letterSpacing: "0.42em", textTransform: "uppercase", fontWeight: 400 }}>trial room</div>
        <div style={{ fontSize: 12, letterSpacing: "0.14em", color: "#9a9a9a", fontWeight: 300 }}>see it on you</div>
      </header>

      <input type="file" id="trial-photo-input" accept="image/*" onChange={onPhotoPick} style={{ display: "none" }} />
      <input type="file" id="trial-scan-input" accept="image/*" capture="environment" onChange={onScanPick} style={{ display: "none" }} />

      {/* MIRROR / TRY-ON PREVIEW */}
      <div data-trial-preview style={{ position: "absolute", left: 0, right: 0, top: 0, zIndex: 1, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "clamp(84px,13vh,138px) clamp(16px,3vw,40px) 0", transformOrigin: "top center", transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1), opacity 0.6s cubic-bezier(0.16,1,0.3,1)", willChange: "transform", pointerEvents: "none" }}>
        <div style={{ pointerEvents: "auto", position: "relative", height: "clamp(250px,52vh,540px)", aspectRatio: "4/5", maxWidth: "100%", borderRadius: 3, background: "#ffffff", border: "1px solid rgba(0,0,0,0.05)", overflow: "hidden", boxShadow: "0 36px 90px rgba(17,17,17,0.08), 0 2px 10px rgba(17,17,17,0.03)" }}>
          {hasPhoto ? (
            <>
              <div role="img" aria-label="your base photo" style={{ position: "absolute", inset: "5%", backgroundImage: `url("${photo}")`, backgroundSize: "contain", backgroundPosition: "center", backgroundRepeat: "no-repeat" }} />
              <label htmlFor="trial-photo-input" title="Change photo" style={{ position: "absolute", bottom: 14, left: "50%", transform: "translateX(-50%)", display: "flex", alignItems: "center", gap: 7, padding: "7px 15px", borderRadius: 999, background: "rgba(255,255,255,0.6)", backdropFilter: "blur(12px) saturate(1.4)", WebkitBackdropFilter: "blur(12px) saturate(1.4)", border: "1px solid rgba(255,255,255,0.75)", boxShadow: "0 6px 18px rgba(17,17,17,0.08)", cursor: "pointer", fontSize: 9, letterSpacing: "0.24em", textTransform: "uppercase", color: "#6f6f6f", fontWeight: 300 }}>
                change photo
              </label>
            </>
          ) : (
            <label htmlFor="trial-photo-input" style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 13, cursor: "pointer" }}>
              <div style={{ fontSize: 13, letterSpacing: "0.42em", textTransform: "uppercase", color: "#c4c1bb", fontWeight: 400 }}>you</div>
              <div style={{ fontSize: 11, letterSpacing: "0.18em", color: "#cbc8c2", fontWeight: 300 }}>build then generate</div>
              <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 8, fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: "#a8a5a0", fontWeight: 300, borderBottom: "1px solid #e7e5e0", paddingBottom: 5 }}>
                <PlusThin size={11} />
                add your photo
              </div>
            </label>
          )}

          {genShown && (
            <div role="img" aria-label="your generated look" style={{ position: "absolute", inset: 0, backgroundImage: `url("${asset(genImg!)}")`, backgroundSize: "cover", backgroundPosition: "center top", backgroundRepeat: "no-repeat", zIndex: 3, animation: "trialReveal 0.95s cubic-bezier(0.16,1,0.3,1) both" }} />
          )}

          {/* CALM LOADING STATE */}
          <div style={{ position: "absolute", inset: 0, zIndex: 4, overflow: "hidden", background: "rgba(255,255,255,0.58)", backdropFilter: "blur(3px)", WebkitBackdropFilter: "blur(3px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 15, opacity: genState === "loading" ? 1 : 0, pointerEvents: genState === "loading" ? "auto" : "none", transition: "opacity 0.65s cubic-bezier(0.16,1,0.3,1)" }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: "-32%", height: "34%", background: "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.85) 50%, rgba(255,255,255,0) 100%)", animation: "trialScan 2.7s cubic-bezier(0.4,0,0.2,1) infinite" }} />
            <div style={{ width: 30, height: 1, background: "#cdcac4" }} />
            <div style={{ fontSize: 11, letterSpacing: "0.34em", textTransform: "uppercase", color: "#9a978f", fontWeight: 300, animation: "trialPulse 2.2s ease-in-out infinite" }}>generating your look</div>
            <div style={{ fontSize: 9, letterSpacing: "0.2em", color: "#c4c1bb", fontWeight: 300 }}>styling the pieces on you</div>
          </div>

          {/* SAVE / SHARE */}
          {genShown && (
            <>
              <div style={{ position: "absolute", bottom: 54, left: "50%", transform: "translateX(-50%)", zIndex: 7, padding: "7px 14px", borderRadius: 999, background: "rgba(17,17,17,0.82)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: "#ffffff", fontWeight: 300, whiteSpace: "nowrap", opacity: confirm ? 1 : 0, transition: "opacity 0.5s cubic-bezier(0.16,1,0.3,1)", pointerEvents: "none" }}>
                {confirm || ""}
              </div>
              <div style={{ position: "absolute", bottom: 14, left: "50%", transform: "translateX(-50%)", zIndex: 6, display: "flex", gap: 8 }}>
                <button onClick={saveLook} title="Save to my looks" style={{ display: "flex", alignItems: "center", gap: 7, padding: "8px 15px", borderRadius: 999, background: "rgba(255,255,255,0.62)", backdropFilter: "blur(12px) saturate(1.4)", WebkitBackdropFilter: "blur(12px) saturate(1.4)", border: "1px solid rgba(255,255,255,0.78)", boxShadow: "0 6px 18px rgba(17,17,17,0.10)", cursor: "pointer", fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "#2c2c2e", fontWeight: 300 }}>
                  <span style={{ position: "relative", width: 12, height: 12, display: "block" }}>
                    <BookmarkOutline size={12} />
                    <BookmarkFill size={12} opacity={savedFill ? "1" : "0"} />
                  </span>
                  {savedFill ? "saved" : "save"}
                </button>
                <button onClick={shareLook} title="Share this look" style={{ display: "flex", alignItems: "center", gap: 7, padding: "8px 15px", borderRadius: 999, background: "rgba(255,255,255,0.62)", backdropFilter: "blur(12px) saturate(1.4)", WebkitBackdropFilter: "blur(12px) saturate(1.4)", border: "1px solid rgba(255,255,255,0.78)", boxShadow: "0 6px 18px rgba(17,17,17,0.10)", cursor: "pointer", fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "#2c2c2e", fontWeight: 300 }}>
                  <ShareIcon size={12} />
                  share
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* BOTTOM SHEET */}
      <div data-trial-sheet style={{ position: "absolute", left: 0, right: 0, bottom: 104, zIndex: 5, minHeight: "27vh", display: "flex", flexDirection: "column", borderRadius: "22px 22px 4px 4px", background: "rgba(255,255,255,0.72)", backdropFilter: "blur(26px) saturate(1.7)", WebkitBackdropFilter: "blur(26px) saturate(1.7)", border: "1px solid rgba(255,255,255,0.8)", boxShadow: "0 -14px 54px rgba(17,17,17,0.10), 0 1px 0 rgba(255,255,255,0.85) inset", transition: "height 0.6s cubic-bezier(0.16,1,0.3,1)", overflow: "hidden" }}>
        <div onPointerDown={onSheetGrab} style={{ flex: "none", padding: "12px 0 10px", display: "flex", justifyContent: "center", cursor: "grab", touchAction: "none", userSelect: "none" }}>
          <div style={{ width: 40, height: 4, borderRadius: 999, background: "rgba(17,17,17,0.16)" }} />
        </div>

        <div style={{ flex: "none", display: "flex", justifyContent: "center", padding: "2px 0 15px" }}>
          <div style={{ display: "flex", gap: 3, padding: 3, borderRadius: 999, background: "rgba(17,17,17,0.05)", border: "1px solid rgba(17,17,17,0.06)" }}>
            {tabBtn("wardrobe", "my wardrobe")}
            {tabBtn("saved", "saved")}
          </div>
        </div>

        <div style={{ flex: "none", display: "flex", justifyContent: "center", marginTop: -7, paddingBottom: 11, opacity: trialTab === "wardrobe" ? 1 : 0, transition: "opacity 0.4s cubic-bezier(0.16,1,0.3,1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap", fontSize: 8.5, letterSpacing: "0.24em", textTransform: "uppercase", color: "#b4b1ab", fontWeight: 300 }}>
            <Lock size={9} />
            private · only you
          </div>
        </div>

        <div data-trial-scroll data-lenis-prevent style={{ flex: 1, minHeight: 0, overflowY: "hidden", overflowX: "hidden", scrollbarWidth: "thin", padding: "4px clamp(8px,2vw,20px) 22px" }}>
          {rails.map((rail) => (
            <div key={rail.cat} style={{ marginBottom: 15 }}>
              <div style={{ fontSize: 9, letterSpacing: "0.28em", textTransform: "uppercase", color: "#a8a5a0", fontWeight: 400, margin: "0 0 7px clamp(8px,2.5vw,22px)" }}>{rail.label}</div>
              <div data-rail style={{ display: "flex", gap: 12, overflowX: "auto", overflowY: "visible", scrollSnapType: "x mandatory", scrollbarWidth: "none", padding: "10px calc(50% - 52px)" }}>
                {rail.scan && (
                  <div data-scantile data-cat={rail.cat} onClick={() => onScanClick(rail.cat)} style={{ flex: "none", width: 104, aspectRatio: "4/5", scrollSnapAlign: "center", border: "1.5px dashed rgba(17,17,17,0.2)", borderRadius: 2, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, cursor: "pointer", background: "rgba(17,17,17,0.015)" }}>
                    <PlusScan size={17} />
                    <span style={{ fontSize: 8, letterSpacing: "0.26em", textTransform: "uppercase", color: "#9a978f", fontWeight: 400 }}>scan</span>
                  </div>
                )}
                {rail.items.map((it) => (
                  <div key={it.id} data-railitem data-cat={rail.cat} data-id={it.id} style={{ flex: "none", width: 104, scrollSnapAlign: "center" }}>
                    <div data-itemcard style={{ position: "relative", width: "100%", aspectRatio: "4/5", borderRadius: 2, overflow: "hidden", background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)", transformOrigin: "center center", willChange: "transform" }}>
                      <div style={{ position: "absolute", inset: 0, background: it.tint }} />
                      <div style={{ position: "absolute", inset: 0, backgroundImage: it.bg, backgroundSize: it.bgSize, backgroundPosition: "center", backgroundRepeat: "no-repeat" }} />
                      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <span style={{ fontSize: 9, letterSpacing: "0.28em", textTransform: "uppercase", color: "#cbc8c2", fontWeight: 300 }}>{it.color}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {scanState === "scanning" && (
          <div style={{ position: "absolute", inset: 0, zIndex: 9, background: "rgba(255,255,255,0.86)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", borderRadius: "22px 22px 4px 4px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}>
            <div style={{ position: "relative", width: 118, aspectRatio: "4/5", borderRadius: 3, overflow: "hidden", background: "#ffffff", boxShadow: "0 18px 44px rgba(17,17,17,0.14)" }}>
              <div style={{ position: "absolute", inset: 0, backgroundImage: scanPhoto ? `url("${scanPhoto}")` : "none", backgroundSize: "cover", backgroundPosition: "center" }} />
              <div style={{ position: "absolute", left: 0, right: 0, top: "-32%", height: "34%", background: "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.92) 50%, rgba(255,255,255,0) 100%)", animation: "trialScan 1.9s cubic-bezier(0.4,0,0.2,1) infinite" }} />
            </div>
            <div style={{ fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase", color: "#9a978f", fontWeight: 300, animation: "trialPulse 2.1s ease-in-out infinite" }}>removing background</div>
            <div style={{ fontSize: 9, letterSpacing: "0.18em", color: "#c4c1bb", fontWeight: 300 }}>adding to your private wardrobe</div>
          </div>
        )}

        <div style={{ flex: "none", padding: "9px clamp(12px,3vw,22px) 13px", borderTop: "1px solid rgba(17,17,17,0.05)" }}>
          <button
            onClick={startGenerate}
            style={{
              width: "100%",
              border: "none",
              cursor: genState === "loading" || genBtnState ? "default" : "pointer",
              padding: 16,
              borderRadius: 3,
              background: genBtnState ? "#f1f0ec" : "#111111",
              color: genBtnState ? "#9a978f" : "#ffffff",
              fontSize: 11,
              letterSpacing: "0.26em",
              textTransform: "uppercase",
              fontWeight: 400,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              boxShadow: genState === "loading" || genBtnState ? "none" : "0 10px 26px rgba(17,17,17,0.20)",
              transition: "background 0.5s cubic-bezier(0.16,1,0.3,1), color 0.5s cubic-bezier(0.16,1,0.3,1), box-shadow 0.5s cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            {genBtnLabel}
          </button>
        </div>
      </div>
    </main>
  );
}
