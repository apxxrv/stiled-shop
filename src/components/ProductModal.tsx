"use client";

import { asset } from "@/lib/asset";
import { tintOf } from "@/lib/colors";
import { useStore } from "@/lib/store";
import { Close } from "./icons";

export default function ProductModal() {
  const m = useStore((s) => s.modal);
  const open = useStore((s) => s.modalOpen);
  const closeModal = useStore((s) => s.closeModal);

  if (!m) return null;

  return (
    <div
      onClick={closeModal}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 60,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        background: open ? "rgba(24,24,26,0.22)" : "rgba(24,24,26,0)",
        backdropFilter: open ? "blur(9px)" : "blur(0px)",
        WebkitBackdropFilter: open ? "blur(9px)" : "blur(0px)",
        transition: "background 0.5s cubic-bezier(0.16,1,0.3,1), backdrop-filter 0.5s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          width: "min(380px,92vw)",
          background: "#FFFFFF",
          border: "1px solid rgba(0,0,0,0.05)",
          borderRadius: 2,
          overflow: "hidden",
          boxShadow: "0 30px 80px rgba(17,17,17,0.18)",
          transform: open ? "scale(1)" : "scale(0.96)",
          opacity: open ? 1 : 0,
          transition: "transform 0.5s cubic-bezier(0.16,1,0.3,1), opacity 0.5s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <button
          onClick={closeModal}
          title="Close"
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            zIndex: 2,
            width: 32,
            height: 32,
            borderRadius: 999,
            border: "1px solid rgba(255,255,255,0.7)",
            background: "rgba(255,255,255,0.6)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            padding: 0,
          }}
        >
          <Close size={12} />
        </button>

        <div style={{ position: "relative", width: "100%", aspectRatio: "4/5", background: "#FFFFFF", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: tintOf(m.hex) }} />
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: m.imageUrl ? `url("${asset(m.imageUrl)}")` : "none",
              backgroundSize: "cover",
              backgroundPosition: "center top",
              backgroundRepeat: "no-repeat",
            }}
          />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase", color: "#cbc8c2", fontWeight: 300 }}>{m.color}</span>
          </div>
        </div>

        <div style={{ padding: "30px 32px 34px", display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 10, letterSpacing: "0.26em", textTransform: "uppercase", color: "#8a8a8a" }}>{m.brand}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            {m.description.map((line, i) => (
              <div key={i} style={{ fontSize: 13, lineHeight: 1.55, color: "#6f6f6f", fontWeight: 300 }}>{line}</div>
            ))}
          </div>
          <div style={{ fontSize: 14, letterSpacing: "0.04em", color: "#111111" }}>{m.price}</div>
          <div style={{ fontSize: 11, letterSpacing: "0.08em", color: "#a8a5a0", fontWeight: 300 }}>✓ Fits your passport</div>
          <a
            href={m.link}
            target="_blank"
            rel="noopener"
            style={{ marginTop: 6, alignSelf: "flex-start", fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#111111", textDecoration: "none", borderBottom: "1px solid #111111", paddingBottom: 3 }}
          >
            View on site
          </a>
        </div>
      </div>
    </div>
  );
}
