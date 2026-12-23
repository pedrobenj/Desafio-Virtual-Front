import { Badge } from "@/components/ui/badge";
import { PUBLICO_NOTIFICACAO_LABEL } from "@/enums/publico-notificacao.enum";
import { formatInstant, pluralize } from "@/lib/utils/format";
import type { Notificacao } from "@/types/comunicacao.interface";

interface EnviadaItemProps {
  notificacao: Notificacao;
}

export function EnviadaItem({ notificacao }: EnviadaItemProps) {
  return (
    <li className="bg-surface rounded-card flex flex-col gap-2 p-4 shadow-[0_1px_0_var(--edge)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <strong>{PUBLICO_NOTIFICACAO_LABEL[notificacao.publico]}</strong>
        {notificacao.modo === "simulado" && <Badge tone="neutral">Simulado</Badge>}
      </div>
      <p className="break-words whitespace-pre-wrap">{notificacao.mensagem}</p>
      <p className="text-muted text-[15px]">
        {formatInstant(notificacao.enviadaEm)}, {pluralize(notificacao.destinatarios, "pessoa", "pessoas")}
      </p>
    </li>
  );
}
