import { ImageResponse } from "next/og";
import { profile } from "./data";

export const alt = `${profile.name} · Full-stack developer for hire`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: 72,
          background: "radial-gradient(circle at 20% 0%, #10362b 0%, #050508 55%)",
          color: "#e9ebf0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, letterSpacing: 6, color: "#6ff2c2" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#6ff2c2" }} />
          OPEN FOR FREELANCE PROJECTS
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2 }}>Full-stack developer</div>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2, color: "#6ff2c2" }}>
            who ships your product.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#9ba0ad" }}>
          <span>{profile.name}</span>
          <span>React · Next.js · Node.js · Go</span>
        </div>
      </div>
    ),
    size,
  );
}
