"use client";

import { useState } from "react";
import { fetchPublicosAction } from "@/app/actions/admin-comunicacao.actions";
import { ChipGroup } from "@/components/ui/chip-group";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { PUBLICO_NOTIFICACAO_LABEL, type PublicoNotificacao } from "@/enums/publico-notificacao.enum";
import { useAdminQuery } from "@/hooks/data/use-admin-query";
import { queryKeys } from "@/lib/utils/query-keys";
import { MensagemForm } from "./mensagem-form";

interface EnviarTabProps {
  desafioId: string;
}

export function EnviarTab({ desafioId }: EnviarTabProps) {
  const [publico, setPublico] = useState<PublicoNotificacao>("todos");
  const query = useAdminQuery(queryKeys.admin.publicos(desafioId), () => fetchPublicosAction(desafioId));
  return (
    <QueryState query={query} skeleton={<SkeletonList count={3} itemClassName="h-32" />}>
      {(publicos) => {
        const selected = publicos.find((item) => item.publico === publico);
        return (
          <>
            <ChipGroup
              label="Para quem"
              options={publicos.map((item) => ({ value: item.publico, label: `${PUBLICO_NOTIFICACAO_LABEL[item.publico]} (${item.quantidade})` }))}
              isSelected={(value) => value === publico}
              onSelect={setPublico}
            />
            {selected && <MensagemForm key={publico} desafioId={desafioId} publico={selected} />}
          </>
        );
      }}
    </QueryState>
  );
}
