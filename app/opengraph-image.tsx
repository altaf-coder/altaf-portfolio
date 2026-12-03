import { ImageResponse } from "next/og";

export const alt = "Muhammad Altaf — Full Stack Developer";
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
          padding: 64,
          background: "#080808",
          color: "#F4F4F5",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 22,
            color: "#C6FF3D",
          }}
        >
          Open to work
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: -2 }}>
            Muhammad Altaf
          </div>
          <div style={{ fontSize: 28, color: "#A1A1AA", maxWidth: 820 }}>
            Full Stack Developer building production-ready SaaS, e-commerce and
            AI products with Next.js, TypeScript and PostgreSQL.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
