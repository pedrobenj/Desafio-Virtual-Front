"use client";

import { useFormContext, useWatch } from "react-hook-form";
import { PaymentMethodChoice } from "@/components/participant/payment-method-choice";
import { Card } from "@/components/ui/card";
import { CheckboxRow } from "@/components/ui/checkbox-row";
import { FormError } from "@/components/ui/form-error";
import { MODALIDADE_LABEL } from "@/enums/modalidade.enum";
import { formatKm, formatMoney } from "@/lib/utils/format";
import type { InscricaoFormValues } from "@/lib/validations/forms/inscricao.schema";
import type { DesafioDetalhe } from "@/types/desafio.interface";

interface StepPagamentoProps {
  desafio: DesafioDetalhe;
}

export function StepPagamento({ desafio }: StepPagamentoProps) {
  const { control, setValue, register, formState } = useFormContext<InscricaoFormValues>();
  const [meta, modalidade, forma] = useWatch({ control, name: ["metaMetros", "modalidade", "formaPagamento"] });
  return (
    <>
      <h1 className="display text-[38px]">Pagamento</h1>
      <Card className="flex flex-col gap-1.5">
        <span>
          {desafio.nome}, {formatKm(meta)}
        </span>
        <span className="text-muted">{MODALIDADE_LABEL[modalidade]}</span>
        <strong className="display text-[44px] leading-none">{formatMoney(desafio.precoCentavos)}</strong>
      </Card>
      <PaymentMethodChoice value={forma} onChange={(value) => setValue("formaPagamento", value)} />
      <div className="flex flex-col gap-1">
        <CheckboxRow label="Li e aceito o regulamento do desafio." {...register("aceiteRegulamento")} />
        <FormError>{formState.errors.aceiteRegulamento?.message}</FormError>
        <CheckboxRow label="Quero receber avisos do desafio por WhatsApp (opcional)." {...register("consentimentoMensagens")} />
      </div>
    </>
  );
}
