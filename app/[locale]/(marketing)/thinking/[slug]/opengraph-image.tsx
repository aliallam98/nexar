import { ImageResponse } from "next/og";
import { getStageBySlug } from "../lib/stages";


export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateImageMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const stage = getStageBySlug(params.slug);
  return [
    {
      id: params.slug,
      alt: stage ? `${stage.title} — The Software Development Cycle` : "Thinking",
      size,
      contentType,
    },
  ];
}

export default function Image({ params }: { params: { slug: string } }) {
  const stage = getStageBySlug(params.slug);
  const title = stage?.title ?? "Thinking";
  const n = stage?.n ?? "";
  const accent = stage?.accent ?? "#C9A227";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#14171C",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 260,
            fontSize: 120,
            fontWeight: 600,
            color: accent,
            background: "#1A1E25",
          }}
        >
          {n}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 64px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 18,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: accent,
              marginBottom: 20,
            }}
          >
            Thinking · Stage {n}
          </div>
          <div style={{ display: "flex", fontSize: 62, color: "#F4F2EC" }}>
            {title}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
