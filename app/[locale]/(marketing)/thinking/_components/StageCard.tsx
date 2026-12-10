import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import type { Stage } from "../lib/stages";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AnimatedButton } from "@/components/animations/AnimatedButton";

export default function StageCard({ stage }: { stage: Stage }) {
  return (
    <li className="list-none border-b pb-10 border-[#0F1D07]/50">
      <Card
        style={{ "--card-accent": stage.accent } as CSSProperties}
        className="flex flex-col gap-8 rounded-3xl border-none bg-transparent p-0 shadow-none md:flex-row md:items-start"
      >
        {/* Thumbnail panel — swap for <Image src={stage.image} /> if you add one */}
        <div
          className="flex aspect-[480/615] w-full shrink-0 items-center justify-center rounded-3xl md:w-[280px]"
          style={{ backgroundColor: "var(--card-accent)" }}
        >
          <span className="text-7xl font-bold text-black/20">{stage.n}</span>
        </div>

        <div className="flex flex-1 flex-col gap-4 pt-2">
          <h3 className="text-3xl font-semibold leading-tight md:text-4xl">
            <Link href={`/thinking/${stage.slug}`} scroll={false}>
              {stage.title}
            </Link>
          </h3>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>{stage.title}</span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: "var(--card-accent)" }}
            />
            <span>{stage.readTime}</span>
          </div>

          <p className="max-w-prose text-base text-muted-foreground">{stage.excerpt}</p>

          <div className="mt-2 flex items-center gap-4">
             <AnimatedButton
             
                        className="bg-[#0F1D19]"
                        effectColor="bg-[#90f188]"
                    >
              <Link href={`/thinking/${stage.slug}`} scroll={false} aria-label={`Read: ${stage.title} — ${stage.excerpt}`}>
               <span className="flex items-center gap-4">
                 Read entry
                <ArrowRight className="h-4 w-4" />
               </span>
              </Link>
            </AnimatedButton>
          </div>
        </div>
      </Card>
    </li>
  );
}

