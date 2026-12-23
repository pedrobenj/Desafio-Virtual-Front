import Link from "next/link";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { firstName } from "@/lib/utils/format";
import { getPainel } from "@/server/api/endpoints/painel";
import { loadForParticipant } from "@/server/api/session/load-painel";
import { InscricaoCard } from "./inscricao-card";
import { LeaveButton } from "./leave-button";
import { MedalCollection } from "./medal-collection";

export async function PainelLista() {
  const painel = await loadForParticipant(getPainel);
  if (!painel.participante || !painel.inscricoes.length) {
    return (
      <>
        <EmptyState
          title="Nenhuma inscrição por aqui"
          description="Não achamos inscrição com este WhatsApp. Confira o número ou escolha um desafio."
          action={
            <Button asChild>
              <Link href="/">Ver desafios abertos</Link>
            </Button>
          }
        />
        <LeaveButton />
      </>
    );
  }
  return (
    <>
      <div>
        <h1 className="display text-[38px]">Oi, {firstName(painel.participante.nome)}!</h1>
        <p className="text-muted">{painel.participante.whatsappMascarado}</p>
      </div>
      <ul className="grid gap-3 md:grid-cols-2">
        {painel.inscricoes.map((inscricao, index) => (
          <InscricaoCard key={inscricao.codigo} order={index} inscricao={inscricao} />
        ))}
      </ul>
      <MedalCollection inscricoes={painel.inscricoes} />
      <LeaveButton />
    </>
  );
}
