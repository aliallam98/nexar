import { Metadata } from "next";
import AboutHero from "./_components/AboutHero";
import AboutManifesto from "./_components/AboutManifesto";
import AboutStats from "./_components/AboutStats";
import AboutCapabilities from "./_components/AboutCapabilities";
import StrokeWord from "@/components/animations/StrokeWord";

export const metadata: Metadata = {
  title: "About Me | Ali Allam",
  description:
    "Frontend developer specializing in React, Next.js, and TypeScript. Building scalable, GraphQL-driven web applications with a focus on performance and accessibility.",
  openGraph: {
    title: "About Me | Ali Allam",
    description:
      "Frontend developer specializing in React, Next.js, and TypeScript. Building scalable, GraphQL-driven web applications with a focus on performance and accessibility.",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <section>
      <StrokeWord
        as="h1"
        word="ABOUT"
        strokeColor="#0F1D07"
        strokeWidth="2px"
        fillPattern={[
          "transparent",
          "#0F1D07/50",
          "transparent",
          "black",
          "#8FD14F/50"

        ]}
        className="text-center text-5xl md:text-7xl lg:text-9xl font-extrabold tracking-tight max-md:mt-20"
      />
      <AboutHero />
      <AboutManifesto />
      <AboutStats />
      <AboutCapabilities />
    </section>
  );
}