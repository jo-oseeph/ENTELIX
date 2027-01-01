import { ImageResponse } from "next/og";

export const alt = "Entelix Technologies Limited - Software Development Company in Kenya";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#101926",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              backgroundColor: "#0A4FE0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
              fontWeight: 800,
              color: "#FFFFFF",
            }}
          >
            EX
          </div>
          <span
            style={{
              fontSize: "24px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#E2E8F0",
            }}
          >
            ENTELIX TECHNOLOGIES
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
            }}
          >
            We Build High-Performance Digital Solutions.
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#94A3B8",
              lineHeight: 1.4,
            }}
          >
            Custom Software • Web Applications • Mobile Apps • AI Integrations
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#60A5FA",
          }}
        >
          <span>entelix.co.ke</span>
          <span style={{ color: "#94A3B8" }}>Nairobi, Kenya</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
