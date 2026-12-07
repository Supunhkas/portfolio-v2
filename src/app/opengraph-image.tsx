import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#141312",
          color: "#f5f2ea",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            color: "#f0575e",
            fontSize: 26,
          }}
        >
          {siteConfig.role}
        </div>
        <div style={{ display: "flex", fontSize: 88, fontWeight: 500, marginTop: 24 }}>
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", fontSize: 36, color: "#a8a296", marginTop: 20, maxWidth: 900 }}>
          {siteConfig.tagline}
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 48 }}>
          {siteConfig.heroStack.slice(0, 5).map((tech) => (
            <div
              key={tech}
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: 999,
                border: "1px solid rgba(245,242,234,0.15)",
                fontSize: 22,
                color: "#d8d3c6",
              }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
