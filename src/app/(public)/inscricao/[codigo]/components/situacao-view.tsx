"use client";

import Link from "next/link";
import { simulateInscricaoPaymentAction } from "@/app/actions/publico.actions";
import { PaymentBox } from "@/components/participant/payment-box";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { INSCRICAO_STATUS_LABEL } from "@/enums/inscricao-status.enum";
import { useSituacaoInscricao } from "@/hooks/data/use-situacao-inscricao";
import { formatKm } from "@/lib/utils/format";
import { inscricaoTone } from "@/lib/utils/status-tone";
import type { InscricaoPublica } from "@/types/inscricao.interface";
import { InscricaoConfirmada } from "./inscricao-confirmada";

interface SituacaoViewProps {
  initial: InscricaoPublica;
}

export function SituacaoView({ initial }: SituacaoViewProps) {
  const query = useSituacaoInscricao(initial);
  const inscricao = query.data;
  if (inscricao.status === "pago" || inscricao.status === "cortesia") {
    return <InscricaoConfirmada inscricao={inscricao} />;
  }
  return (
    <>
      <h1 className="display text-[38px] text-balance">
        {inscricao.status === "aguardando_pagamento" ? `Falta pouco, ${inscricao.primeiroNome}!` : "Situação da inscrição"}
      </h1>
      <Card className="flex flex-col gap-2">
        <Badge tone={inscricaoTone[inscricao.status]} className="self-start">
          {INSCRICAO_STATUS_LABEL[inscricao.status]}
        </Badge>
        <strong className="display text-[26px]">{inscricao.desafio.nome}</strong>
        <span className="text-muted">
          Meta de {formatKm(inscricao.metaMetros)}, inscrição {inscricao.codigo}
        </span>
      </Card>
      {inscricao.cobranca ? (
        <PaymentBox
          cobranca={inscricao.cobranca}
          valorCentavos={inscricao.valorCentavos}
          simulate={() => simulateInscricaoPaymentAction(inscricao.codigo)}
          onSimulated={() => void query.refetch()}
        />
      ) : (
        <Button asChild block>
          <Link href="/">Ver desafios abertos</Link>
        </Button>
      )}
    </>
  );
}
