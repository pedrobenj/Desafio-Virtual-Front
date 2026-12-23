"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { buyComboAction } from "@/app/actions/publico.actions";
import { AddressFields } from "@/components/participant/address-fields";
import { PersonFields } from "@/components/participant/person-fields";
import { WizardFrame } from "@/components/participant/wizard-frame";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { useIdempotencyKey } from "@/hooks/use-idempotency-key";
import {
  COMBO_STEP_FIELDS,
  comboInscricaoFormSchema,
  emptyComboInscricao,
  toComprarComboRequest,
  type ComboInscricaoFormValues,
} from "@/lib/validations/forms/combo-inscricao.schema";
import type { ComboPublico } from "@/types/combo-publico.interface";
import { StepMetas } from "./step-metas";
import { StepPagamentoCombo } from "./step-pagamento-combo";

type Step = 1 | 2 | 3;

interface ComboWizardProps {
  combo: ComboPublico;
}

export function ComboWizard({ combo }: ComboWizardProps) {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const idempotency = useIdempotencyKey();
  const form = useForm<ComboInscricaoFormValues>({
    resolver: zodResolver(comboInscricaoFormSchema),
    defaultValues: emptyComboInscricao(combo),
  });
  const buy = useActionMutation(
    (values: ComboInscricaoFormValues) => buyComboAction(combo.id, toComprarComboRequest(values), idempotency.current()),
    {
      silentError: true,
      onSuccess: (compra) => {
        const checkout = compra.cobranca?.urlCheckout;
        if (checkout) window.location.assign(checkout);
        else router.push(`/combos/compras/${compra.codigo}`);
      },
      // Queda de rede mantém a chave, para repetir sem duplicar.
      onError: (error) => {
        if ("status" in error && error.status !== 0) idempotency.renew();
      },
    },
  );
  const submit = form.handleSubmit((values) => buy.mutate(values));
  const goNext = async () => {
    if (await form.trigger(COMBO_STEP_FIELDS[step], { shouldFocus: true })) setStep((step + 1) as Step);
  };
  return (
    <FormProvider {...form}>
      <WizardFrame
        step={step}
        total={3}
        error={buy.error?.message}
        isBusy={buy.isPending || buy.isSuccess}
        onBack={() => (step === 1 ? router.push("/combos") : setStep((step - 1) as Step))}
        onSubmit={() => void (step === 3 ? submit() : goNext())}
      >
        {step === 1 && <StepMetas combo={combo} />}
        {step === 2 && (
          <>
            <h1 className="display text-[38px] text-balance">Quem vai receber as medalhas?</h1>
            <PersonFields />
            <AddressFields />
          </>
        )}
        {step === 3 && <StepPagamentoCombo combo={combo} />}
      </WizardFrame>
    </FormProvider>
  );
}
