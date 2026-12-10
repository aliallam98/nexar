"use client";

import { useTranslation } from "react-i18next";

export default function AboutManifesto() {
    const { t } = useTranslation();

    return (
        <section className="py-24 md:py-32">
            <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Sticky label */}
                <div className="lg:col-span-3">
                    <p className="text-sm uppercase tracking-[0.2em] text-[#0F1D07]/50 lg:sticky lg:top-32">
                        {t("aboutManifestoLabel")}
                    </p>
                </div>

                {/* Statement */}
                <div className="lg:col-span-9 flex flex-col gap-8">
                    <p className="text-2xl md:text-4xl lg:text-5xl font-medium leading-snug text-[#0F1D07]">
                        {t("aboutManifestoText1")}
                    </p>
                    <p className="text-xl md:text-2xl text-[#0F1D07]/70 leading-relaxed">
                        {t("aboutManifestoText2")}
                    </p>
                    <p className="text-xl md:text-2xl text-[#0F1D07]/70 leading-relaxed">
                        {t("aboutManifestoText3")}
                    </p>
                </div>
            </div>
        </section>
    );
}