import { ImageResponse } from "next/og";

export const alt = "APOTHECARY holistic healthcare supplements research workbench";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "#0e1311",
        color: "#e9efea",
        padding: 72,
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: 28, color: "#6fc4a0", letterSpacing: 4, textTransform: "uppercase" }}>
        Independent research. Sells nothing.
      </div>
      <div style={{ fontSize: 88, fontWeight: 800, marginTop: 12 }}>APOTHECARY</div>
      <div style={{ fontSize: 36, color: "#b6c2bb", marginTop: 16, maxWidth: 900 }}>
        Holistic healthcare supplements research workbench and personal protocol ledger. 134 evidence-graded
        supplements. Educational only, not medical advice.
      </div>
    </div>,
    { ...size },
  );
}
