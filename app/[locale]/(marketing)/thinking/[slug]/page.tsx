import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAdjacentStages, getAllStages, getStageBySlug } from "../lib/stages";
import { siteConfig } from "../lib/seo";
import ArticleContent from "../_components/ArticleContent";


export function generateStaticParams() {
  return getAllStages().map((stage) => ({ slug: stage.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const stage = getStageBySlug(params.slug);
  if (!stage) return {};

  const url = `${siteConfig.url}/thinking/${stage.slug}`;
  const title = `${stage.title} — The Software Development Cycle`;

  return {
    title,
    description: stage.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: stage.excerpt,
      url,
      siteName: siteConfig.name,
      type: "article",
      images: [
        {
          url: `${siteConfig.url}/thinking/${stage.slug}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: stage.excerpt,
    },
  };
}

export default async function StageArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const stage = getStageBySlug(slug);
  if (!stage) notFound();

  const { prev, next } = getAdjacentStages(stage.slug);
  const url = `${siteConfig.url}/thinking/${stage.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: stage.title,
    description: stage.excerpt,
    url,
    author: { "@type": "Person", name: siteConfig.author },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: url,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Thinking",
        item: `${siteConfig.url}/thinking`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: stage.title,
        item: url,
      },
    ],
  };

  return (
    <main className="min-h-screen">
      {/* eslint-disable-next-line react/no-danger */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {/* eslint-disable-next-line react/no-danger */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <nav
        aria-label="Breadcrumb"
        style={{ maxWidth: 760, margin: "0 auto", padding: "24px 24px 0" }}
      >
        <Link href="/thinking" style={{ fontSize: 14, color: "#5b564a" }}>
          &larr; Thinking
        </Link>
      </nav>

      <ArticleContent stage={stage} headingLevel="h1" variant="standalone" />

      <nav
        aria-label="Stage navigation"
        style={{
          maxWidth: 760,
          margin: "0 auto",
          padding: "0 24px 80px",
          display: "flex",
          justifyContent: "space-between",
          gap: 16,
          fontSize: 14,
        }}
      >
        {prev ? (
          <Link href={`/thinking/${prev.slug}`}>&larr; {prev.title}</Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/thinking/${next.slug}`}>{next.title} &rarr;</Link>
        ) : (
          <span />
        )}
      </nav>
    </main>
  );
}
