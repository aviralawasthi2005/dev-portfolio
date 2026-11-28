import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const alt = portfolioData.meta.title;
export const size = {
  width: 1200,
  height: 630,
};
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
          backgroundColor: "#F4F1EA",
          color: "#1A1A1A",
          padding: "64px 72px",
          border: "1px solid rgba(26,26,26,0.14)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(26,26,26,0.18)",
            paddingBottom: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                border: "2px solid #1A1A1A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "Georgia, serif",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              AA
            </div>
            <span
              style={{
                fontFamily: "monospace",
                fontSize: "18px",
                letterSpacing: "0.14em",
                color: "#57534E",
              }}
            >
              KANPUR, INDIA · BACKEND & FULL-STACK
            </span>
          </div>

          <div
            style={{
              backgroundColor: "#D9480F",
              color: "#F4F1EA",
              padding: "8px 16px",
              fontFamily: "monospace",
              fontSize: "16px",
              letterSpacing: "0.1em",
            }}
          >
            OPEN TO WORK
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "86px",
              fontWeight: 600,
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
            }}
          >
            Aviral Awasthi
          </div>
          <div
            style={{
              fontSize: "30px",
              lineHeight: 1.4,
              color: "#57534E",
              maxWidth: "900px",
            }}
          >
            {portfolioData.hero.positioning}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(26,26,26,0.18)",
            paddingTop: "24px",
            fontFamily: "monospace",
            fontSize: "18px",
            color: "#57534E",
          }}
        >
          <span>Node.js · Spring Boot · React · PostgreSQL · MongoDB</span>
          <span style={{ color: "#D9480F" }}>aviralawasthi789@gmail.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
