"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { createInscricaoAction } from "@/app/actions/publico.actions";
import { WizardFrame } from "@/components/participant/wizard-frame";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { useIdempotencyKey } from "@/hooks/use-idempotency-key";
import { emptyEndereco } from "@/lib/validations/forms/endereco.schema";
import {
  INSCRICAO_STEP_FIELDS,
  inscricaoFormSchema,
  toInscricaoRequest,
  type InscricaoFormValues,
} from "@/lib/validations/forms/inscricao.schema";
import type { DesafioDetalhe } from "@/types/desafio.interface";
import { StepDados } from "./step-dados";
import { StepMeta } from "./step-meta";
import { StepPagamento } from "./step-pagamento";

type Step = 1 | 2 | 3;

interface InscricaoWizardProps {
  desafio: DesafioDetalhe;
}

export function InscricaoWizard({ desafio }: InscricaoWizardProps) {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const idempotency = useIdempotencyKey();
  const metas = desafio.metasMetros;
  const form = useForm<InscricaoFormValues>({
    resolver: zodResolver(inscricaoFormSchema),
    defaultValues: {
      metaMetros: metas.includes(100_000) ? 100_000 : metas[0],
      modalidade: desafio.modalidades[0],
      nome: "",
      whatsapp: "",
      ...emptyEndereco,
      formaEntrega: desafio.formasEntrega[0],
      formaPagamento: "pix",
      aceiteRegulamento: false,
      consentimentoMensagens: false,
    },
  });
  const create = useActionMutation(
    (values: InscricaoFormValues) => createInscricaoAction(toInscricaoRequest(desafio.slug, values), idempotency.current()),
    {
      silentError: true,
      onSuccess: (inscricao) => {
        const checkout = inscricao.cobranca?.urlCheckout;
        if (checkout) window.location.assign(checkout);
        else router.push(`/inscricao/${inscricao.codigo}`);
      },
      // Resposta da API encerra a tentativa; queda de rede mantém a chave para repetir sem duplicar.
      onError: (error) => {
        if ("status" in error && error.status !== 0) idempotency.renew();
      },
    },
  );

  const goNext = async () => {
    if (await form.trigger(INSCRICAO_STEP_FIELDS[step], { shouldFocus: true })) setStep((step + 1) as Step);
  };
  const goBack = () => (step === 1 ? router.push(`/desafios/${desafio.slug}`) : setStep((step - 1) as Step));
  const submit = form.handleSubmit((values) => create.mutate(values));

  return (
    <FormProvider {...form}>
      <WizardFrame
        step={step}
        total={3}
        error={create.error?.message}
        isBusy={create.isPending || create.isSuccess}
        onBack={goBack}
        onSubmit={() => void (step === 3 ? submit() : goNext())}
      >
        {step === 1 && <StepMeta desafio={desafio} />}
        {step === 2 && <StepDados desafio={desafio} />}
        {step === 3 && <StepPagamento desafio={desafio} />}
      </WizardFrame>
    </FormProvider>
  );
}
