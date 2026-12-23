"use client";

import { updateAutomaticaAction } from "@/app/actions/admin-comunicacao.actions";
import { SwitchRow } from "@/components/ui/switch-row";
import { NOTIFICACAO_AUTOMATICA_LABEL } from "@/enums/notificacao-automatica.enum";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { queryKeys } from "@/lib/utils/query-keys";
import type { NotificacaoAutomaticaItem } from "@/types/comunicacao.interface";

interface AutomaticaRowProps {
  automatica: NotificacaoAutomaticaItem;
}

export function AutomaticaRow({ automatica: { tipo, ativa } }: AutomaticaRowProps) {
  const toggle = useActionMutation((next: boolean) => updateAutomaticaAction(tipo, next), {
    invalidate: queryKeys.admin.automaticas,
    successMessage: (data) => (data.ativa ? "Mensagem automática ligada." : "Mensagem automática desligada."),
  });
  return (
    <li className="py-1.5">
      <SwitchRow
        label={NOTIFICACAO_AUTOMATICA_LABEL[tipo]}
        checked={toggle.isPending ? toggle.variables : ativa}
        disabled={toggle.isPending}
        onCheckedChange={(next) => toggle.mutate(next)}
      />
    </li>
  );
}
