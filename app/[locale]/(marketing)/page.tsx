"use client";
import RotatingTextEffect from "@/components/animations/RotatingTextEffect";

import ImageComparisonSlider from "@/components/animations/ImageComparisonSlider";
import CollectionSlider from "@/components/main-page-sections/CollectionSlider";
import ScrollVelocitySection from "@/components/main-page-sections/ScrollVelocitySection";
import { LandingSection } from "@/components/main-page-sections/LandingSection";
import { TrustedBySection } from "@/components/main-page-sections/TrustedBySection";
import { ProblemSolutionSection } from "@/components/main-page-sections/ProblemSolutionSection";
import { KeyFeaturesSection } from "@/components/main-page-sections/KeyFeaturesSection";
import { AnimatedHeading } from "@/components/animations/AnimatedHeading";
import StyledSection from "@/components/common/StyledSection";
import ScrollWidthShowcase from "../ScrollWidthShowcase";
import MediaParallaxCard from "./MediaParallaxCard";
import { Logo } from "@/components/Logo";
import StrokeWord from "@/components/animations/StrokeWord";


const videoItem = {
  id: "video-section",
  title: "",
  textColor: "#0F1D07",
  bgColor: "",
  type: "video",
  src: "/473d9b59-70d9cca0.mp4",
};


const MarketingMainPage = () => {
  return (
    <>
      <section className="mt-20">
        <div className="container">
          <div className="max-md:pt-4">
            <AnimatedHeading
              effect="splitReveal"
              className="text-[26px] md:text-4xl lg:text-8xl m-0!"
              text="Extraordinary"
            />
            <AnimatedHeading
              effect="splitReveal"
              className="text-[30px] md:text-4xl lg:text-8xl "
              text="Digital Experiences"
            />
          </div>
        </div>
      </section>


      {/* ShowCase */}
      <ScrollWidthShowcase
        item={videoItem}
      />
      <div className="min-h-screen pt-20">
        <div className="container text-center capitalize">
          <AnimatedHeading
            className="text-4xl md:text-5xl max-w-6xl mb-0! mx-auto"
            text="We design and build"
            triggerOnScroll
          />
          <AnimatedHeading
            className="text-6xl md:text-7xl lg:text-9xl  max-w-6xl mb-0! mx-auto"
            text="world-class"
            triggerOnScroll
          />
          <AnimatedHeading
            className="text-4xl md:text-5xl max-w-6xl mx-auto"
            text="digital products"
            triggerOnScroll
          />
        </div>
        <div className="container">
          <MediaParallaxCard
            src="/473d9b59-70d9cca0.mp4"
            type="video"
            ratio="21 / 9"
            intensity={0.22}
            scale={1.12}
            radius={50}
            eyebrow="Featured Film"
            title="Crafted for those who notice the details"
            align="bottom-left"
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(6, 1fr)",
              gap: "1.25rem",
              marginTop: "1.25rem",
            }}
          >
            <div style={{ gridColumn: "span 3" }}>
              <MediaParallaxCard
                src="https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?q=80&w=1200&auto=format&fit=crop"
                ratio="1 / 1"
                intensity={0.3}
                scale={1.18}
                radius={50}
                eyebrow="Timepieces"
                title="Swiss movement, hand finished"

              />
            </div>
            <div style={{ gridColumn: "span 3" }}>
              <MediaParallaxCard
                src="https://images.unsplash.com/photo-1601924994987-69e26d50dc26?q=80&w=1200&auto=format&fit=crop"
                ratio="1 / 1"
                intensity={0.3}
                scale={1.18}
                radius={50}
                eyebrow="Motoring"
                title="Coachbuilt, one of forty made"
              />
            </div>
          </div>
          {/* <div className="h-screen" /> */}
        </div>
      </div>
      {/* <div className="h-screen"></div> */}
      {/* <LandingSection /> */}
      {/* <TrustedBySection /> */}
      {/* <ProblemSolutionSection /> */}
      {/* <KeyFeaturesSection /> */}
    </>
  );
};

export default MarketingMainPage;


