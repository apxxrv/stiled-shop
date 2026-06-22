import type { CSSProperties } from "react";

interface IconProps {
  size?: number;
  className?: string;
  style?: CSSProperties;
}

export function HeartSolid({ size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#2c2c2e" stroke="none">
      <path d="M12 19.6 C12 19.6 4.2 14.9 4.2 9.5 C4.2 6.9 6.1 5.1 8.4 5.1 C10.1 5.1 11.4 6.1 12 7.4 C12.6 6.1 13.9 5.1 15.6 5.1 C17.9 5.1 19.8 6.9 19.8 9.5 C19.8 14.9 12 19.6 12 19.6 Z" />
    </svg>
  );
}

export function PlusThin({ size = 11, stroke = "#a8a5a0" }: IconProps & { stroke?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.6" strokeLinecap="round">
      <path d="M12 5 V19 M5 12 H19" />
    </svg>
  );
}

export function PlusScan({ size = 17 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#9a978f" strokeWidth="1.5" strokeLinecap="round">
      <path d="M12 6 V18 M6 12 H18" />
    </svg>
  );
}

export function Lock({ size = 9 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#b4b1ab" strokeWidth="1.8">
      <rect x="5" y="11" width="14" height="9" rx="1.6" />
      <path d="M8 11 V8 a4 4 0 0 1 8 0 V11" strokeLinecap="round" />
    </svg>
  );
}

export function Close({ size = 12 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="1.6" strokeLinecap="round">
      <path d="M5 5 L19 19 M19 5 L5 19" />
    </svg>
  );
}

export function ShareIcon({ size = 12 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#2c2c2e" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 V14 M8 6.5 L12 3 L16 6.5" />
      <path d="M6 12 V19 H18 V12" />
    </svg>
  );
}

export function BookmarkOutline({ size = 12 }: IconProps & { style?: CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#2c2c2e" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", inset: 0 }}>
      <path d="M7 4 H17 V20 L12 16.5 L7 20 Z" />
    </svg>
  );
}

export function BookmarkFill({ size = 12, opacity }: IconProps & { opacity: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#2c2c2e" stroke="none" style={{ position: "absolute", inset: 0, opacity, transition: "opacity 0.3s cubic-bezier(0.16,1,0.3,1)" }}>
      <path d="M7 4 H17 V20 L12 16.5 L7 20 Z" />
    </svg>
  );
}

// ---- Nav icons: each renders outline + solid (fill toggled by opacity) ----
const NAV_OUTLINE_STYLE: CSSProperties = {
  position: "absolute",
  inset: 0,
  filter: "drop-shadow(0 1px 1.5px rgba(0,0,0,0.05))",
};

function navSolidStyle(fill: boolean): CSSProperties {
  return {
    position: "absolute",
    inset: 0,
    opacity: fill ? 1 : 0,
    transition: "opacity 0.3s cubic-bezier(0.16,1,0.3,1)",
  };
}

export function NavTops({ fill }: { fill: boolean }) {
  const d = "M8.5 3.8 L10 5.6 C11.2 6.6 12.8 6.6 14 5.6 L15.5 3.8 L20 7.6 L17.4 10.6 L17.4 20.2 L6.6 20.2 L6.6 10.6 L4 7.6 Z";
  return (
    <>
      <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="#b4b1ab" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={NAV_OUTLINE_STYLE}>
        <path d={d} />
      </svg>
      <svg width="23" height="23" viewBox="0 0 24 24" fill="#111111" stroke="none" style={navSolidStyle(fill)}>
        <path d={d} />
      </svg>
    </>
  );
}

export function NavBottoms({ fill }: { fill: boolean }) {
  const d = "M7.3 3.5 H16.7 L16.9 8 L15.6 20.5 L12.7 20.5 L12 10.5 L11.3 20.5 L8.4 20.5 L7.1 8 Z";
  return (
    <>
      <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="#b4b1ab" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={NAV_OUTLINE_STYLE}>
        <path d={d} />
        <path d="M7.2 6 H16.8" />
      </svg>
      <svg width="23" height="23" viewBox="0 0 24 24" fill="#111111" stroke="none" style={navSolidStyle(fill)}>
        <path d={d} />
      </svg>
    </>
  );
}

export function NavShoes({ fill }: { fill: boolean }) {
  const d = "M2.8 17.4 V15.7 C2.8 14.7 3.6 14.1 5 13.9 L9 9.2 L11.2 11.8 C13.6 13 17.4 13.5 19.9 14.3 C21.1 14.7 21.4 15.4 21.4 16.4 V17.4 Z";
  return (
    <>
      <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="#b4b1ab" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={NAV_OUTLINE_STYLE}>
        <path d={d} />
        <path d="M11.2 11.8 L9.6 13.6" />
        <path d="M13.6 12.7 L12 14.5" />
      </svg>
      <svg width="23" height="23" viewBox="0 0 24 24" fill="#111111" stroke="none" style={navSolidStyle(fill)}>
        <path d={d} />
      </svg>
    </>
  );
}

export function NavHeart({ fill }: { fill: boolean }) {
  const d = "M12 19.6 C12 19.6 4.2 14.9 4.2 9.5 C4.2 6.9 6.1 5.1 8.4 5.1 C10.1 5.1 11.4 6.1 12 7.4 C12.6 6.1 13.9 5.1 15.6 5.1 C17.9 5.1 19.8 6.9 19.8 9.5 C19.8 14.9 12 19.6 12 19.6 Z";
  return (
    <>
      <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="#b4b1ab" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={NAV_OUTLINE_STYLE}>
        <path d={d} />
      </svg>
      <svg width="23" height="23" viewBox="0 0 24 24" fill="#111111" stroke="none" style={navSolidStyle(fill)}>
        <path d={d} />
      </svg>
    </>
  );
}

export function NavTrial({ fill }: { fill: boolean }) {
  return (
    <>
      <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="#b4b1ab" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={NAV_OUTLINE_STYLE}>
        <path d="M12 8.6 C12 6.8 13.8 6.6 13.8 8.2" />
        <path d="M12 8.6 L4.8 14.2 C4.1 14.7 4.4 15.6 5.3 15.6 L18.7 15.6 C19.6 15.6 19.9 14.7 19.2 14.2 Z" />
      </svg>
      <svg width="23" height="23" viewBox="0 0 24 24" fill="#111111" stroke="none" style={navSolidStyle(fill)}>
        <path d="M12 8.6 L4.8 14.2 C4.1 14.7 4.4 15.6 5.3 15.6 L18.7 15.6 C19.6 15.6 19.9 14.7 19.2 14.2 Z" />
        <path d="M12 8.6 C12 6.8 13.8 6.6 13.8 8.2" fill="none" stroke="#111111" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    </>
  );
}
