"use client";

import { useRouter } from "next/navigation";
import ArticleContent from "./ArticleContent";
import { Stage } from "../lib/stages";
import ScrollExpandSheet from "@/components/ScrollExpandSheet";

export default function StageSheet({ stage }: { stage: Stage }) {
  const router = useRouter();

  return (
    <ScrollExpandSheet
      isOpen
      onClose={() => router.back()}
      bgColor="#EDEBE3"
      ariaLabel={`${stage.title} — Thinking`}
    >
      <ArticleContent stage={stage} headingLevel="h2" variant="sheet" />
    </ScrollExpandSheet>
  );
}
