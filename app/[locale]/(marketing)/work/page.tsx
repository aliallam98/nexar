import { AnimatedHeading } from "@/components/animations/AnimatedHeading";
import { Metadata } from "next";
import MediaParallaxCard, { MediaType } from "../MediaParallaxCard";
import Works from "./_components/Works";
import StrokeWord from "@/components/animations/StrokeWord";

export const metadata: Metadata = {
    title: "Work - NeXar",
    description: "Explore NeXar's portfolio of work and case studies.",
};

export default function WorkPage() {
    return (
        <section>
            <StrokeWord
                as="h1"
                word="WORK"
                strokeColor="#0F1D07"
                strokeWidth="2px"
                fillPattern={[
                    "transparent",
                    "#0F1D07/50",
                    "transparent",
                    "black",
                ]}
                className="text-center text-5xl md:text-7xl lg:text-9xl font-extrabold tracking-tight max-md:mt-20" />
            <div className="container flex py-12 size-full capitalize text-5xl md:text-7xl lg:text-8xl">
                <AnimatedHeading
                    text="idea"
                    effect="splitReveal"
                    className=" text-[#0F1D07]"
                />
                <AnimatedHeading
                    text="to"
                    effect="splitReveal"
                    className="text-[#0F1D07]/50"
                />
                <AnimatedHeading
                    text="execution"
                    effect="splitReveal"
                    className="text-[#8FD14F]"
                />
            </div>
            <Works />
        </section>
    );
}