"use client";

import { useFormContext, useWatch } from "react-hook-form";
import { AddressFields } from "@/components/participant/address-fields";
import { PersonFields } from "@/components/participant/person-fields";
import { ChoiceButton } from "@/components/ui/choice-button";
import { SectionTitle } from "@/components/ui/section-title";
import { FORMA_ENTREGA_LABEL } from "@/enums/forma-entrega.enum";
import type { InscricaoFormValues } from "@/lib/validations/forms/inscricao.schema";
import type { DesafioDetalhe } from "@/types/desafio.interface";

interface StepDadosProps {
  desafio: DesafioDetalhe;
}

export function StepDados({ desafio }: StepDadosProps) {
  const { control, setValue } = useFormContext<InscricaoFormValues>();
  const formaEntrega = useWatch({ control, name: "formaEntrega" });
  return (
    <>
      <h1 className="display text-[38px] text-balance">Quem vai receber a medalha?</h1>
      <PersonFields />
      <AddressFields />
      {desafio.formasEntrega.length > 1 && (
        <>
          <SectionTitle className="text-2xl">Como quer receber?</SectionTitle>
          <div role="group" aria-label="Forma de entrega" className="grid grid-cols-2 gap-2.5">
            {desafio.formasEntrega.map((option) => (
              <ChoiceButton key={option} className="py-2 text-base" isSelected={option === formaEntrega} onClick={() => setValue("formaEntrega", option)}>
                {FORMA_ENTREGA_LABEL[option]}
              </ChoiceButton>
            ))}
          </div>
        </>
      )}
    </>
  );
}
