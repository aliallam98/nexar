"use client";

import BriefForm from "@/components/brief-form/BriefForm";
import { AnimatedHeading } from "@/components/animations/AnimatedHeading";
import StrokeWord from "@/components/animations/StrokeWord";

export default function ContactPage() {
  return (
    <section className="container pb-4">
      <div className="text-center">
        <StrokeWord
          as="h1"
          word="CONTACT"
          strokeColor="#0F1D07"
          strokeWidth="2px"
          fillPattern={[
            "transparent",
            "#0F1D07/50",
            "transparent",
            "black",
            "transparent",
            "#0F1D07/10",
            "#0F1D07/80",
          ]}
          className="text-center text-5xl md:text-7xl lg:text-9xl font-extrabold tracking-tight max-md:mt-20" />
        <AnimatedHeading
          effect="splitReveal"
          text="I’ve got a great feeling about this"
          className="text-xl md:text-4xl xl:text-5xl"
        />
      </div>
      <BriefForm />
    </section>
  );
}