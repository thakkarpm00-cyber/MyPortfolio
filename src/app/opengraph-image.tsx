import { ImageResponse } from "next/og";
import { portfolioConfig } from "@/config/portfolio";

export const alt = "Piyush Thakkar — Associate Software Developer";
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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.26), transparent 45%), radial-gradient(circle at 20% 80%, rgba(34, 211, 238, 0.16), transparent 45%)",
          padding: "72px",
          color: "#f4f4f5",
          fontFamily: "system-ui, sans-serif",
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
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.18)",
              backgroundColor: "rgba(255,255,255,0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            PT
          </div>
          <span
            style={{
              fontSize: "22px",
              color: "#22d3ee",
              letterSpacing: "0.04em",
            }}
          >
            {portfolioConfig.hero.role}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
            }}
          >
            {portfolioConfig.hero.name}
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#a1a1aa",
              maxWidth: "920px",
              lineHeight: 1.35,
            }}
          >
            {portfolioConfig.hero.headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "14px",
            fontSize: "18px",
            color: "#d4d4d8",
          }}
        >
          {["Next.js", "TypeScript", "React", "Node.js", "PostgreSQL", "Prisma"].map(
            (tech) => (
              <div
                key={tech}
                style={{
                  border: "1px solid rgba(255,255,255,0.14)",
                  backgroundColor: "rgba(255,255,255,0.05)",
                  borderRadius: "10px",
                  padding: "8px 18px",
                }}
              >
                {tech}
              </div>
            )
          )}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
