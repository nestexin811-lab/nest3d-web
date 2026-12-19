import { ImageResponse } from "next/og";

export const alt = "Nest3D: we help your buildings sell before they are built";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#0E0F11", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 36, fontWeight: 700, letterSpacing: 2 }}>NEST<span style={{ color: "#C8875A" }}>3D</span></div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 22, letterSpacing: 4, color: "#C8875A", textTransform: "uppercase" }}>Architectural visualization studio</div>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.08, marginTop: 20, maxWidth: 980 }}>We help your buildings sell before they are built.</div>
        </div>
        <div style={{ fontSize: 24, color: "#A3A7AE" }}>3D renders · Walkthroughs · Interactive VR · 360° tours</div>
      </div>
    ),
    size,
  );
}
