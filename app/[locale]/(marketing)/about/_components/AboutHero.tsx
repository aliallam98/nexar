"use client";

import { useTranslation } from "react-i18next";
import { AnimatedHeading } from "@/components/animations/AnimatedHeading";

export default function AboutHero() {
    const { t } = useTranslation();

    return (
        <section className="pt-20">
            <div className="container ">
                {/* <p className="text-sm uppercase tracking-[0.2em] text-[#0F1D07]/50 mb-6">
                    {t("aboutHeroEyebrow")}
                </p> */}
                <AnimatedHeading
                    effect="splitReveal"
                    className="text-5xl md:text-7xl lg:text-8xl m-0! text-[#0F1D07]/50"
                    text={t("aboutHeroTitle1")}
                />
                <AnimatedHeading
                    effect="splitReveal"
                    className="text-5xl md:text-7xl lg:text-8xl m-0! text-[#0F1D07]"
                    text={t("aboutHeroTitle2")}
                />
                <AnimatedHeading
                    effect="splitReveal"
                    className="text-5xl md:text-7xl lg:text-8xl text-[#8FD14F]"
                    text={t("aboutHeroTitle3")}
                />
            </div>
        </section>
    );
}