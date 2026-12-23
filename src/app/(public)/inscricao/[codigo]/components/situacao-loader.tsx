import { notFound } from "next/navigation";
import { ApiError } from "@/server/api/api-error";
import { getInscricaoPublica } from "@/server/api/endpoints/publico";
import { SituacaoView } from "./situacao-view";

interface SituacaoLoaderProps {
  params: Promise<{ codigo: string }>;
}

async function load(codigo: string) {
  try {
    return await getInscricaoPublica(codigo);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
}

export async function SituacaoLoader({ params }: SituacaoLoaderProps) {
  return <SituacaoView initial={await load((await params).codigo)} />;
}
