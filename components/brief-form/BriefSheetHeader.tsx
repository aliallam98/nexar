"use client";

export default function BriefSheetHeader() {
    return (
        <div className="p-8 md:p-12 flex flex-col gap-6 text-[#0F1D19]">
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight">
                Let's get started.
            </h2>
            <div className="flex flex-col gap-1">
                <p className="text-lg md:text-xl font-semibold">
                    Fill in the blanks and we'll respond in one business day.
                </p>
                <p className="text-lg md:text-xl text-black/40">
                    Just want to chat? Call or email, we're a nice bunch.
                </p>
            </div>
        </div>
    );
}