import { notFound } from "next/navigation";
import { getStageBySlug } from "../../lib/stages";
import StageSheet from "../../_components/StageSheet";

export default async function InterceptedStagePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const stage = getStageBySlug(slug);
  if (!stage) notFound();
  return <StageSheet stage={stage} />;
}