"use client";

import { useFormContext } from "react-hook-form";
import { CheckboxRow } from "@/components/ui/checkbox-row";
import { FormError } from "@/components/ui/form-error";

interface TermsFormValues {
  aceiteRegulamento: boolean;
  consentimentoMensagens: boolean;
}

interface TermsFieldsProps {
  label: string;
}

/** O consentimento de mensagens fica separado do aceite do regulamento (LGPD). */
export function TermsFields({ label }: TermsFieldsProps) {
  const { register, formState } = useFormContext<TermsFormValues>();
  return (
    <div className="flex flex-col gap-1">
      <CheckboxRow label={label} {...register("aceiteRegulamento")} />
      <FormError>{formState.errors.aceiteRegulamento?.message}</FormError>
      <CheckboxRow label="Quero receber avisos do desafio por WhatsApp (opcional)." {...register("consentimentoMensagens")} />
    </div>
  );
}
