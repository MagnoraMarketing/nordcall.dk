import { ImageResponse } from "next/og";

export const alt = "Magnora Outbound – Få mere ud af hvert eneste salgslead";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg, #121D38 0%, #1B2A5C 60%, #3249CE 130%)", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: "linear-gradient(135deg,#596CE7,#3249CE)", display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
            <div style={{ width: 7, height: 17, borderRadius: 4, background: "rgba(255,255,255,.75)" }} />
            <div style={{ width: 7, height: 30, borderRadius: 4, background: "white" }} />
            <div style={{ width: 7, height: 23, borderRadius: 4, background: "rgba(255,255,255,.85)" }} />
          </div>
          <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -2 }}>magnora outbound</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, letterSpacing: -3, maxWidth: 950 }}>Få mere ud af hvert eneste salgslead</div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#B9C2FF" }}>Power dialer · Outbound calling · Lead management · Mødebooking</div>
        </div>
      </div>
    ),
    size,
  );
}
