import { MedalSpin } from "@/components/motion/medal-spin";
import { ENTREGA_STATUS_LABEL } from "@/enums/entrega-status.enum";
import type { PainelInscricao } from "@/types/painel.interface";

interface CollectionMedalProps {
  inscricao: PainelInscricao;
}

export function CollectionMedal({ inscricao }: CollectionMedalProps) {
  return (
    <li className="flex flex-col items-center gap-1 text-center">
      <MedalSpin ilustracao={inscricao.desafio.capa.ilustracao} label={`Medalha do ${inscricao.desafio.nome}`} className="w-24" />
      <strong className="leading-tight">{inscricao.desafio.nome.replace("Desafio ", "")}</strong>
      {inscricao.entrega && <span className="text-muted text-[15px]">Entrega: {ENTREGA_STATUS_LABEL[inscricao.entrega.status].toLowerCase()}</span>}
    </li>
  );
}
