import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Thinking — The Software Development Cycle";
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
          justifyContent: "flex-end",
          background: "#14171C",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 20,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#9AA0AC",
            marginBottom: 24,
          }}
        >
          Thinking / Process Log
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 68,
            color: "#F4F2EC",
            lineHeight: 1.05,
            maxWidth: 900,
          }}
        >
          The software development cycle — annotated
        </div>
      </div>
    ),
    { ...size }
  );
}
