import type { Metadata } from "next";
import { getAllStages } from "./lib/stages";
import { siteConfig } from "./lib/seo";
import StageCard from "./_components/StageCard";
import StrokeWord from "@/components/animations/StrokeWord";

const title = "Thinking — The Software Development Cycle";
const description =
  "Six stages, six field notes: planning, analysis, design, implementation, testing & integration, and maintenance — what actually happens at each point in the loop.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteConfig.url}/thinking` },
  openGraph: {
    title,
    description,
    url: `${siteConfig.url}/thinking`,
    siteName: siteConfig.name,
    type: "website",
    images: [
      { url: `${siteConfig.url}/thinking/opengraph-image`, width: 1200, height: 630, alt: title },
    ],
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function ThinkingIndexPage() {
  const stages = getAllStages();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: title,
    description,
    itemListElement: stages.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${siteConfig.url}/thinking/${s.slug}`,
      name: s.title,
    })),
  };

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <StrokeWord
        as="h1"
        word="THINKING"
        strokeColor="#0F1D07"
        strokeWidth="2px"
        fillPattern={[
          "transparent",
          "#0F1D07/50",
          "transparent",
          "black",
          "transparent",
          "#0F1D07/10",
          "#0F1D07/10",
          "#0F1D07/80",
        ]}
        className="text-center text-5xl md:text-7xl lg:text-9xl font-extrabold tracking-tight max-md:mt-20" />

      <div className="container  mx-auto max-w-4xl px-8 pb-[120px]">
        <section aria-label="Software development cycle stages">
          <ul className="flex list-none flex-col gap-16 p-0">
            {stages.map((stage) => (
              <StageCard key={stage.slug} stage={stage} />
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}