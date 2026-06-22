"use client";

import { asset } from "@/lib/asset";
import { tintOf } from "@/lib/colors";
import type { Product } from "@/lib/types";
import { HeartSolid } from "./icons";

interface TileProps {
  product: Product;
  col: number;
  onOpen?: () => void;
  onRemove?: () => void;
}

export default function Tile({ product, col, onOpen, onRemove }: TileProps) {
  const setHover = (e: React.SyntheticEvent, hover: boolean) => {
    const fish = e.currentTarget.querySelector<HTMLElement>("[data-fisheye]");
    if (fish) (fish as HTMLElement & { _hover?: boolean })._hover = hover;
  };

  return (
    <div
      data-card="1"
      data-col={col}
      onMouseEnter={(e) => setHover(e, true)}
      onMouseLeave={(e) => setHover(e, false)}
      onClick={onOpen}
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: "4/5",
        overflow: "hidden",
        cursor: "pointer",
        background: "#FFFFFF",
      }}
    >
      <div
        data-fisheye="1"
        style={{
          position: "absolute",
          inset: 0,
          transformOrigin: "center center",
          willChange: "transform,opacity",
          opacity: 1,
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: tintOf(product.hex) }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: product.imageUrl ? `url("${asset(product.imageUrl)}")` : "none",
            backgroundSize: "cover",
            backgroundPosition: "center top",
            backgroundRepeat: "no-repeat",
          }}
        />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 10, letterSpacing: "0.32em", textTransform: "uppercase", color: "#cbc8c2", fontWeight: 300 }}>
            {product.color}
          </span>
        </div>
      </div>

      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          title="Remove from wishlist"
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            zIndex: 3,
            width: 34,
            height: 34,
            borderRadius: 999,
            border: "1px solid rgba(255,255,255,0.7)",
            background: "rgba(255,255,255,0.5)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            padding: 0,
          }}
        >
          <HeartSolid size={16} />
        </button>
      )}
    </div>
  );
}
