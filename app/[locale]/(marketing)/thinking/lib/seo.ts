// Central place for anything metadata/JSON-LD needs to reference.
// Update NEXT_PUBLIC_SITE_URL in your env once you have a real domain —
// everything else (canonicals, OG urls, sitemap, JSON-LD) reads from here.
export const siteConfig = {
  name: "Your Name — Thinking",
  author: "Your Name",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  description:
    "Field notes on the software development cycle — planning, analysis, design, implementation, testing, and maintenance.",
};