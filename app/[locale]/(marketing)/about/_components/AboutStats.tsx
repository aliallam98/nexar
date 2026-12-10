"use client";

import { useTranslation } from "react-i18next";

export default function AboutStats() {
    const { t } = useTranslation();

    const stats = [
        { value: t("aboutStat1Value"), label: t("aboutStat1Label") },
        { value: t("aboutStat2Value"), label: t("aboutStat2Label") },
        { value: t("aboutStat3Value"), label: t("aboutStat3Label") },
        { value: t("aboutStat4Value"), label: t("aboutStat4Label") },
    ];

    return (
        <section className="py-16 md:py-24 bg-[#0F1D07] text-[#FBFAF7]">
            <div className="container">
                <p className="text-sm uppercase tracking-[0.2em] text-[#FBFAF7]/50 mb-12">
                    {t("aboutStatsLabel")}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {stats.map((stat, index) => (
                        <div key={index} className="flex flex-col gap-2">
                            <span className="text-4xl md:text-5xl font-bold text-[#8FD14F]">
                                {stat.value}
                            </span>
                            <span className="text-base text-[#FBFAF7]/70">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}