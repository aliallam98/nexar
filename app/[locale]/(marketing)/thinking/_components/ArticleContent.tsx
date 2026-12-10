import type { CSSProperties } from "react";
import type { Stage } from "../lib/stages";

export default function ArticleContent({
  stage,
  headingLevel = "h1",
  variant = "sheet",
}: {
  stage: Stage;
  headingLevel?: "h1" | "h2";
  variant?: "sheet" | "standalone";
}) {
  const Heading = headingLevel;
  const isStandalone = variant === "standalone";

  return (
    <article
      className="font-[var(--font-body)] text-[#232219]"
      style={{ "--sheet-accent": stage.accent } as CSSProperties}
    >
      <header
        className={
          isStandalone
            ? "mx-auto max-w-[760px] px-6 pt-10 pb-7"
            : "border-b border-black/[0.08] mx-auto max-w-[760px] px-6 pt-10 pb-7"
        }
      >
        <p className="mb-4 flex items-center gap-2.5 font-[var(--font-mono)] text-xs uppercase tracking-[0.1em] text-[var(--sheet-accent,#8a6d54)]">
          <span className="text-[15px] font-semibold">{stage.n}</span> / 06 &nbsp;&mdash;&nbsp;{" "}
          {stage.slug}
        </p>
        <Heading className="mb-2.5 font-[var(--font-display)] text-[clamp(30px,4vw,44px)] font-medium leading-[1.06]">
          {stage.title}
        </Heading>
        <p className="max-w-[640px] text-[16.5px] leading-relaxed text-[#5b564a]">
          {stage.lede}
        </p>
      </header>

      <div
        className={
          isStandalone
            ? "mx-auto max-w-[760px] px-6 pt-7 pb-[90px]"
            : "mx-auto max-w-[760px] px-6 pt-7 pb-[90px]"
        }
      >
        <div className="mb-6">
          {stage.tags.map((tag) => (
            <span
              key={tag}
              className="mr-2 mb-2 inline-block rounded-full bg-[color-mix(in_srgb,var(--sheet-accent,#8a6d54)_14%,transparent)] px-2.5 py-[5px] font-[var(--font-mono)] text-[11px] text-[var(--sheet-accent,#8a6d54)]"
            >
              {tag}
            </span>
          ))}
        </div>

        {stage.body.map((paragraph, i) => (
          <p key={i} className="mb-5 text-base leading-[1.75] text-[#3a362c]">
            {paragraph}
          </p>
        ))}

        <h3 className="mt-[34px] mb-3.5 font-[var(--font-mono)] text-[12.5px] uppercase tracking-[0.08em] text-[var(--sheet-accent,#8a6d54)]">
          {stage.heading}
        </h3>
        <ul className="mb-5 list-disc pl-5">
          {stage.list.map((item, i) => (
            <li key={i} className="mb-2 text-[15.5px] leading-[1.65] text-[#3a362c]">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}