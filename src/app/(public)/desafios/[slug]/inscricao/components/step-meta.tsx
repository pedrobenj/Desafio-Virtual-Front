"use client";

import { useFormContext, useWatch } from "react-hook-form";
import { Medal } from "@/components/brand/medal";
import { Card } from "@/components/ui/card";
import { ChoiceButton } from "@/components/ui/choice-button";
import { SectionTitle } from "@/components/ui/section-title";
import { MODALIDADE_LABEL } from "@/enums/modalidade.enum";
import { formatKm } from "@/lib/utils/format";
import type { InscricaoFormValues } from "@/lib/validations/forms/inscricao.schema";
import type { DesafioDetalhe } from "@/types/desafio.interface";

interface StepMetaProps {
  desafio: DesafioDetalhe;
}

export function StepMeta({ desafio }: StepMetaProps) {
  const { control, setValue } = useFormContext<InscricaoFormValues>();
  const [meta, modalidade] = useWatch({ control, name: ["metaMetros", "modalidade"] });
  return (
    <>
      <h1 className="display text-[38px]">Qual é a sua meta?</h1>
      <Card className="bg-panel on-panel flex items-center gap-4 pt-0">
        <Medal ilustracao={desafio.capa.ilustracao} className="w-28 flex-none" />
        <div>
          <strong className="display text-[46px] leading-none">{formatKm(meta)}</strong>
          <p className="text-lilac mt-1">
            {desafio.nome}
            <br />
            {formatKm(meta / desafio.diasTotais, 1)} por dia
          </p>
        </div>
      </Card>
      <div role="group" aria-label="Meta" className="grid grid-cols-3 gap-2.5">
        {desafio.metasMetros.map((option) => (
          <ChoiceButton key={option} isSelected={option === meta} onClick={() => setValue("metaMetros", option)}>
            {formatKm(option)}
          </ChoiceButton>
        ))}
      </div>
      <SectionTitle className="text-2xl">Modalidade</SectionTitle>
      <div role="group" aria-label="Modalidade" className="grid grid-cols-2 gap-2.5">
        {desafio.modalidades.map((option) => (
          <ChoiceButton key={option} isSelected={option === modalidade} onClick={() => setValue("modalidade", option)}>
            {MODALIDADE_LABEL[option]}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
