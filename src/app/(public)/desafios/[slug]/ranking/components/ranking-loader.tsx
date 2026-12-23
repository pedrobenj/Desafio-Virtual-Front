import { notFound } from "next/navigation";
import { BackLink } from "@/components/layout/back-link";
import { ApiError } from "@/server/api/api-error";
import { getRankingPublico } from "@/server/api/endpoints/publico";
import { RankingPublicoView } from "./ranking-publico-view";

interface RankingLoaderProps {
  params: Promise<{ slug: string }>;
}

async function load(slug: string) {
  try {
    return await getRankingPublico(slug, {});
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
}

export async function RankingLoader({ params }: RankingLoaderProps) {
  const { slug } = await params;
  const initial = await load(slug);
  return (
    <>
      <BackLink href={`/desafios/${slug}`}>{initial.desafioNome}</BackLink>
      <h1 className="display text-[38px]">Ranking</h1>
      <RankingPublicoView slug={slug} initial={initial} />
    </>
  );
}
