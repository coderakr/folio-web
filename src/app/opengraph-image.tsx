import { ImageResponse } from "next/og";
export const alt = "Folio. Your documents. A whole new dimension.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        color: "#f5f5f5",
        background: "radial-gradient(ellipse at 90% 90%, #34305a, #08090b 65%)",
      }}
    >
      <div style={{ fontSize: 34, color: "#a5a6ef", marginBottom: 50 }}>
        folio. / YOUR PERSONAL PDF LIBRARY
      </div>
      <div style={{ fontSize: 78, letterSpacing: -4 }}>Your documents.</div>
      <div style={{ fontSize: 78, letterSpacing: -4, color: "#a5a6ef" }}>
        A whole new dimension.
      </div>
      <div style={{ fontSize: 22, marginTop: 50, color: "#a1a1aa" }}>
        OPEN SOURCE · OFFLINE FIRST · ANDROID
      </div>
    </div>,
    size,
  );
}
