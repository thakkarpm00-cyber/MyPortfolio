import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "36px",
          background: "linear-gradient(135deg, #14141c 0%, #09090b 100%)",
          border: "6px solid #8b5cf6",
          fontFamily: "system-ui, sans-serif",
          fontWeight: 800,
          fontSize: "74px",
          letterSpacing: "-0.04em",
        }}
      >
        <span style={{ color: "#fafafa" }}>P</span>
        <span style={{ color: "#22d3ee" }}>T</span>
      </div>
    ),
    {
      ...size,
    }
  );
}
