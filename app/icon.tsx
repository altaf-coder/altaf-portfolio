import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0A0A0B",
          borderRadius: 8,
          border: "1px solid rgba(198,255,61,0.45)",
          color: "#C6FF3D",
          fontSize: 12,
          fontWeight: 700,
          fontFamily: "sans-serif",
        }}
      >
        MA
      </div>
    ),
    { ...size }
  );
}
