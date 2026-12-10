"use client";

import { useTranslation } from "react-i18next";

export default function AboutCapabilities() {
    const { t } = useTranslation();

    const capabilities = [
        {
            title: t("aboutCapabilityStrategy"),
            items: t("aboutCapabilityStrategyItems")
                .split(",")
                .map((s) => s.trim()),
        },
        {
            title: t("aboutCapabilityDesign"),
            items: t("aboutCapabilityDesignItems")
                .split(",")
                .map((s) => s.trim()),
        },
        {
            title: t("aboutCapabilityDevelopment"),
            items: t("aboutCapabilityDevelopmentItems")
                .split(",")
                .map((s) => s.trim()),
        },
        {
            title: t("aboutCapabilityTechnology"),
            items: t("aboutCapabilityTechnologyItems")
                .split(",")
                .map((s) => s.trim()),
        },
        {
            title: t("aboutCapabilityOptimisation"),
            items: t("aboutCapabilityOptimisationItems")
                .split(",")
                .map((s) => s.trim()),
        },
        {
            title: t("aboutCapabilitySupport"),
            items: t("aboutCapabilitySupportItems")
                .split(",")
                .map((s) => s.trim()),
        },
    ];

    return (
        <section className="py-24 md:py-32">
            <div className="container">
                {/* Header */}
                <div className="mb-16">
                    <p className="text-sm uppercase tracking-[0.2em] text-[#0F1D07]/50 mb-4">
                        {t("aboutCapabilitiesLabel")}
                    </p>
                    <h2 className="text-4xl md:text-6xl font-bold text-[#0F1D07] mb-6">
                        {t("aboutCapabilitiesTitle")}
                    </h2>
                    <p className="text-xl md:text-2xl text-[#0F1D07]/70 max-w-3xl leading-relaxed">
                        {t("aboutCapabilitiesIntro")}
                    </p>
                </div>

                {/* 2×3 bento grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {capabilities.map((capability, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-3xl border border-[#0F1D07]/10 bg-[#FBFAF7] p-8 transition-all duration-500 hover:border-[#8FD14F]/60 hover:shadow-xl hover:shadow-[#8FD14F]/10 hover:-translate-y-1"
                        >
                            {/* Number */}
                            <span className="text-sm font-semibold text-[#8FD14F] mb-6 block">
                                {String(index + 1).padStart(2, "0")}
                            </span>

                            {/* Title */}
                            <h3 className="text-2xl font-semibold text-[#0F1D07] mb-6">
                                {capability.title}
                            </h3>

                            {/* Items */}
                            <ul className="flex flex-col gap-2.5">
                                {capability.items.map((item, i) => (
                                    <li
                                        key={i}
                                        className="flex items-start gap-2 text-[#0F1D07]/70"
                                    >
                                        <span className="mt-2.5 h-1 w-1 rounded-full bg-[#8FD14F] flex-shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}