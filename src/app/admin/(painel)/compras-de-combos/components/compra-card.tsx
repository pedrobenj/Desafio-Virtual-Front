"use client";

import { changeCompraComboStatusAction } from "@/app/actions/admin-vendas.actions";
import { StatusPicker } from "@/components/admin/status-picker";
import { WhatsappButton } from "@/components/ui/whatsapp-button";
import { COMPRA_COMBO_STATUS, type CompraComboStatus } from "@/enums/compra-combo-status.enum";
import { FORMA_PAGAMENTO_LABEL } from "@/enums/forma-pagamento.enum";
import { INSCRICAO_STATUS_LABEL } from "@/enums/inscricao-status.enum";
import { useStatusChange } from "@/hooks/data/use-status-change";
import { formatDay, formatMoney, pluralize } from "@/lib/utils/format";
import { inscricaoTone } from "@/lib/utils/status-tone";
import type { CompraCombo } from "@/types/venda.interface";

interface CompraCardProps {
  compra: CompraCombo;
}

export function CompraCard({ compra }: CompraCardProps) {
  const { participante, status } = compra;
  const change = useStatusChange<CompraComboStatus>(changeCompraComboStatusAction, (to) =>
    to === "pago"
      ? `${participante.nome} entrou nos desafios do combo.`
      : `Compra de ${participante.nome}: ${INSCRICAO_STATUS_LABEL[to].toLowerCase()}.`,
  );
  return (
    <li className="bg-surface rounded-card flex flex-col gap-3 p-4 shadow-[0_1px_0_var(--edge)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-xl font-bold">{participante.nome}</h2>
          <p className="text-muted">
            {compra.codigo}, {formatDay(compra.data)}
          </p>
        </div>
        <strong className="flex-none text-lg tabular-nums">{formatMoney(compra.valorCentavos)}</strong>
      </div>
      <p className="flex-1">
        {compra.comboNome}
        <span className="text-muted block">
          {pluralize(compra.quantidadeDesafios, "desafio", "desafios")}, {FORMA_PAGAMENTO_LABEL[compra.formaPagamento]}
        </span>
      </p>
      <div className="flex">
        <StatusPicker
          title={`Compra de ${participante.nome}`}
          status={status}
          statuses={COMPRA_COMBO_STATUS}
          labels={INSCRICAO_STATUS_LABEL}
          tones={inscricaoTone}
          isSaving={change.isPending}
          onChange={(to) => change.mutate({ id: compra.id, from: status, to })}
        />
      </div>
      <WhatsappButton name={participante.nome} phone={participante.whatsapp} label="Chamar no WhatsApp" />
    </li>
  );
}
