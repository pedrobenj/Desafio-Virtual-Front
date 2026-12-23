"use client";

import { useFormContext, useWatch } from "react-hook-form";
import { PaymentMethodChoice } from "@/components/participant/payment-method-choice";
import { TermsFields } from "@/components/participant/terms-fields";
import { Card } from "@/components/ui/card";
import { MODALIDADE_LABEL } from "@/enums/modalidade.enum";
import { formatKm, formatMoney } from "@/lib/utils/format";
import type { ComboInscricaoFormValues } from "@/lib/validations/forms/combo-inscricao.schema";
import type { ComboPublico } from "@/types/combo-publico.interface";

interface StepPagamentoComboProps {
  combo: ComboPublico;
}

export function StepPagamentoCombo({ combo }: StepPagamentoComboProps) {
  const { control, setValue } = useFormContext<ComboInscricaoFormValues>();
  const [itens, forma] = useWatch({ control, name: ["itens", "formaPagamento"] });
  return (
    <>
      <h1 className="display text-[38px]">Pagamento</h1>
      <Card className="flex flex-col gap-3">
        <strong className="text-lg">{combo.nome}</strong>
        <ul className="flex flex-col gap-2">
          {combo.desafios.map((desafio, index) => (
            <li key={desafio.id}>
              {desafio.nome}, {formatKm(itens[index]!.metaMetros)}
              <span className="text-muted block text-[15px]">{MODALIDADE_LABEL[itens[index]!.modalidade]}</span>
            </li>
          ))}
        </ul>
        <strong className="display text-[44px] leading-none">{formatMoney(combo.precoCentavos)}</strong>
        {combo.economiaCentavos > 0 && <span className="text-muted">Você economiza {formatMoney(combo.economiaCentavos)}.</span>}
      </Card>
      <PaymentMethodChoice value={forma} onChange={(value) => setValue("formaPagamento", value)} />
      <TermsFields label="Li e aceito o regulamento de todos os desafios do combo." />
    </>
  );
}
