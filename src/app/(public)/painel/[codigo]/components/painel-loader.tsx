import { getPainel, getPainelDetalhe } from "@/server/api/endpoints/painel";
import { loadForParticipant } from "@/server/api/session/load-painel";
import { PainelView } from "./painel-view";

interface PainelLoaderProps {
  params: Promise<{ codigo: string }>;
}

export async function PainelLoader({ params }: PainelLoaderProps) {
  const { codigo } = await params;
  const [painel, resumo] = await loadForParticipant(() => Promise.all([getPainelDetalhe(codigo), getPainel()]));
  return <PainelView key={codigo} initial={painel} inscricoes={resumo.inscricoes} />;
}
