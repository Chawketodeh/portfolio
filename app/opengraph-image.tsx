import { ImageResponse } from "next/og";

export const alt = "Chawket Odeh - Junior Full-Stack Software Engineer";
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
          position: "relative",
          overflow: "hidden",
          background: "#050816",
          color: "#f8fafc",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            opacity: 0.22,
            backgroundImage:
              "linear-gradient(rgba(148,163,184,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,.18) 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 520,
            height: 520,
            borderRadius: 999,
            right: -90,
            top: -130,
            background: "radial-gradient(circle, rgba(56,189,248,.34), rgba(56,189,248,0) 68%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 520,
            height: 520,
            borderRadius: 999,
            left: 360,
            bottom: -370,
            background: "radial-gradient(circle, rgba(139,92,246,.38), rgba(139,92,246,0) 70%)",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 68, width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 54, height: 54, borderRadius: 14, border: "1px solid rgba(56,189,248,.5)", background: "rgba(8,13,26,.72)", fontSize: 20, fontWeight: 700 }}>CO</div>
              <div style={{ display: "flex", fontSize: 19, color: "#94a3b8", letterSpacing: 2 }}>PORTFOLIO / 2026</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 17, color: "#cbd5e1" }}>
              <span style={{ width: 10, height: 10, borderRadius: 99, background: "#38bdf8", boxShadow: "0 0 20px #38bdf8" }} />
              Sousse, Tunisia
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: 920 }}>
            <div style={{ display: "flex", fontSize: 23, color: "#38bdf8", letterSpacing: 2.6, marginBottom: 22 }}>HELLO, I&apos;M CHAWKET ODEH</div>
            <div style={{ display: "flex", flexDirection: "column", fontSize: 70, lineHeight: 1.04, letterSpacing: -3, fontWeight: 700 }}>
              <span>Junior Full-Stack</span>
              <span style={{ color: "#cbd5e1" }}>Software Engineer.</span>
            </div>
            <div style={{ display: "flex", marginTop: 28, fontSize: 21, color: "#94a3b8" }}>React آ· Next.js آ· Node.js آ· MySQL آ· Production web applications</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 84, height: 2, background: "#38bdf8" }} />
            <div style={{ display: "flex", color: "#64748b", fontSize: 16, letterSpacing: 2 }}>BUILDING CLEAR, RELIABLE DIGITAL SYSTEMS</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}

