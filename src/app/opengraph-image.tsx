import { ImageResponse } from "next/og";

export const alt = "Subash M R - Frontend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share preview card, drawn at build time. */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#09090b",
          color: "#f4f4f5",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#a1a1aa" }}>
          <span>SUBASH //</span>
          <span>FRONTEND ENGINEER</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 26, color: "#71717a", marginBottom: 16 }}>
            {"// INITIALIZING_SESSION_1.0"}
          </span>
          <span style={{ fontSize: 96, fontWeight: 800, lineHeight: 1.05 }}>Subash M R</span>
          <span style={{ fontSize: 36, color: "#a1a1aa", marginTop: 24 }}>
            React, TypeScript, WordPress, Shopify
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            color: "#71717a",
            borderTop: "1px solid #27272a",
            paddingTop: 24,
          }}
        >
          <span>Full Stack Intern at YS Innovation</span>
          <span>Coimbatore, India</span>
        </div>
      </div>
    ),
    size,
  );
}
