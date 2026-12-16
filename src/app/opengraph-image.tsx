import { ImageResponse } from "next/og";
import { clientConfig } from "@/lib/config";

export const alt = "Subash M R — Full Stack & Frontend Developer";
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
          background: "#141517",
          color: "#f7f7f5",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "rgba(247,247,245,0.6)",
          }}
        >
          <span>© Code by Subash</span>
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: "#3b66f5",
              }}
            />
            Coimbatore, India
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontSize: 24,
              color: "#3b66f5",
              marginBottom: 18,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Full Stack & Frontend Developer
          </span>
          <span style={{ fontSize: 92, fontWeight: 600, lineHeight: 1.04, letterSpacing: "-0.03em" }}>
            Subash M R
          </span>
          <span style={{ fontSize: 32, color: "rgba(247,247,245,0.68)", marginTop: 22 }}>
            React · Next.js · TypeScript · WordPress · Shopify
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            color: "rgba(247,247,245,0.5)",
            borderTop: "1px solid rgba(247,247,245,0.14)",
            paddingTop: 24,
          }}
        >
          <span>
            {clientConfig.isWorking
              ? `${clientConfig.currentRole} at ${clientConfig.currentCompany}`
              : clientConfig.availabilityText}
          </span>
          <span>Updated {clientConfig.lastUpdated}</span>
        </div>
      </div>
    ),
    size,
  );
}
