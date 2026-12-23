"use client";

import Link from "next/link";
import { simulateCompraComboPaymentAction } from "@/app/actions/publico.actions";
import { PaymentBox } from "@/components/participant/payment-box";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { INSCRICAO_STATUS_LABEL } from "@/enums/inscricao-status.enum";
import { useSituacaoCompraCombo } from "@/hooks/data/use-situacao-compra-combo";
import { formatKm } from "@/lib/utils/format";
import { inscricaoTone } from "@/lib/utils/status-tone";
import type { CompraComboPublica } from "@/types/combo-publico.interface";
import { ComboConfirmado } from "./combo-confirmado";

interface CompraComboViewProps {
  initial: CompraComboPublica;
}

export function CompraComboView({ initial }: CompraComboViewProps) {
  const query = useSituacaoCompraCombo(initial);
  const compra = query.data;
  if (compra.status === "pago") return <ComboConfirmado compra={compra} />;
  return (
    <>
      <h1 className="display text-[38px] text-balance">
        {compra.status === "aguardando_pagamento" ? `Falta pouco, ${compra.primeiroNome}!` : "Situação da compra"}
      </h1>
      <Card className="flex flex-col gap-2">
        <Badge tone={inscricaoTone[compra.status]} className="self-start">
          {INSCRICAO_STATUS_LABEL[compra.status]}
        </Badge>
        <strong className="display text-[26px]">{compra.comboNome}</strong>
        <ul>
          {compra.itens.map((item) => (
            <li key={item.desafio.slug}>
              {item.desafio.nome}, {formatKm(item.metaMetros)}
            </li>
          ))}
        </ul>
        <span className="text-muted">Compra {compra.codigo}</span>
      </Card>
      {compra.cobranca ? (
        <PaymentBox
          cobranca={compra.cobranca}
          valorCentavos={compra.valorCentavos}
          simulate={() => simulateCompraComboPaymentAction(compra.codigo)}
          onSimulated={() => void query.refetch()}
        />
      ) : (
        <Button asChild block>
          <Link href="/combos">Ver combos</Link>
        </Button>
      )}
    </>
  );
}
