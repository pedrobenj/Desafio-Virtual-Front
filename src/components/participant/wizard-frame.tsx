"use client";

import { ChevronLeft } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { ProgressBar } from "@/components/motion/progress-bar";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";

interface WizardFrameProps {
  step: number;
  total: number;
  error?: string;
  isBusy: boolean;
  onBack: () => void;
  /** Avança ou, no último passo, envia. */
  onSubmit: () => void;
  children: ReactNode;
}

/** Moldura das inscrições em passos: voltar, progresso, erro e um botão. */
export function WizardFrame({ step, total, error, isBusy, onBack, onSubmit, children }: WizardFrameProps) {
  const top = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    top.current?.focus();
  }, [step]);
  return (
    <form
      noValidate
      className="flex flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <div ref={top} tabIndex={-1} className="flex items-center gap-3 outline-none">
        <Button variant="soft" size="icon" aria-label="Voltar" onClick={onBack} disabled={isBusy}>
          <ChevronLeft aria-hidden="true" />
        </Button>
        <span className="text-muted font-semibold">
          Passo {step} de {total}
        </span>
      </div>
      <ProgressBar value={(step / total) * 100} label="Etapas da inscrição" className="h-1.5" />
      <Reveal key={step} className="flex flex-col gap-5">
        {children}
      </Reveal>
      <FormError>{error}</FormError>
      <Button type="submit" block isLoading={isBusy}>
        {step < total ? "Continuar" : isBusy ? "Enviando..." : "Ir para o pagamento"}
      </Button>
    </form>
  );
}
