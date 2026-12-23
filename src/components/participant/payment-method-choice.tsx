"use client";

import { ChoiceButton } from "@/components/ui/choice-button";
import { FORMA_PAGAMENTO, FORMA_PAGAMENTO_LABEL, type FormaPagamento } from "@/enums/forma-pagamento.enum";

interface PaymentMethodChoiceProps {
  value: FormaPagamento;
  onChange: (value: FormaPagamento) => void;
}

export function PaymentMethodChoice({ value, onChange }: PaymentMethodChoiceProps) {
  return (
    <div role="group" aria-label="Forma de pagamento" className="grid grid-cols-2 gap-2.5">
      {FORMA_PAGAMENTO.map((option) => (
        <ChoiceButton key={option} isSelected={option === value} onClick={() => onChange(option)}>
          {FORMA_PAGAMENTO_LABEL[option]}
        </ChoiceButton>
      ))}
    </div>
  );
}
