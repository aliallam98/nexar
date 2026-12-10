import { CSSProperties, ElementType, ReactNode } from "react";

type StrokeWordProps = {
  word: string;
  as?: ElementType; // heading level for the WHOLE word: "h1", "h2", ...
  strokeColor?: string;
  strokeWidth?: string;
  /**
   * Fill for each letter, in order. Cycles if shorter than the word.
   * Defaults to all-transparent (fully hollow word).
   */
  fillPattern?: string[];
  className?: string; // classes for the outer heading (size, weight, tracking, flex layout...)
};

function resolveColor(value: string): string {
  const match = value.match(/^#([0-9a-fA-F]{3,8})\/(\d{1,3})$/);
  if (!match) return value;
  let hex = match[1];
  const alphaPct = Math.min(100, Math.max(0, parseInt(match[2], 10)));
  if (hex.length === 3) hex = hex.split("").map((c) => c + c).join("");
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alphaPct / 100})`;
}

/**
 * StrokeWord — renders ONE semantic heading for a word, with each letter
 * individually styled (stroke + optional fill) via inline <span>s.
 *
 * This keeps the page to a single real heading (good for SEO/a11y) while
 * still letting each letter look different, e.g. alternating hollow/filled.
 *
 * Usage:
 *   <StrokeWord
 *     as="h1"
 *     word="THINKING"
 *     strokeColor="#0F1D07"
 *     strokeWidth="2px"
 *     fillPattern={["transparent", "#0F1D07/50", "transparent", "black", "transparent", "#0F1D07/10", "#0F1D07/10", "#0F1D07/80"]}
 *     className="flex items-center justify-center w-full text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight"
 *   />
 */
export default function StrokeWord({
  word,
  as: Tag = "h1",
  strokeColor = "#000000",
  strokeWidth = "2px",
  fillPattern = ["transparent"],
  className = "",
}: StrokeWordProps): ReactNode {
  const resolvedStroke = resolveColor(strokeColor);

  const baseVars = {
    "--stroke-color": resolvedStroke,
    "--stroke-width": strokeWidth,
  } as CSSProperties;

  return (
    <Tag className={className} style={baseVars} aria-label={word}>
      {word.split("").map((letter, i) => {
        const fill = resolveColor(fillPattern[i % fillPattern.length]);
        return (
          <span
            key={i}
            aria-hidden="true"
            style={{ "--stroke-fill": fill } as CSSProperties}
            className={[
              "[color:var(--stroke-fill)]",
              "[-webkit-text-stroke:var(--stroke-width)_var(--stroke-color)]",
              "[@supports(not(-webkit-text-stroke:1px_black))]:[color:var(--stroke-color)]",
              "[@supports(not(-webkit-text-stroke:1px_black))]:[text-shadow:-1px_-1px_0_var(--stroke-color),1px_-1px_0_var(--stroke-color),-1px_1px_0_var(--stroke-color),1px_1px_0_var(--stroke-color)]",
            ].join(" ")}
          >
            {letter}
          </span>
        );
      })}
    </Tag>
  );
}