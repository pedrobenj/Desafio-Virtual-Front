"use client";

import { Share2 } from "lucide-react";
import { motion } from "motion/react";
import { Dialog } from "radix-ui";
import { medalSpinVariants, popVariants } from "@/animations/celebration.animation";
import { Confetti } from "@/components/motion/confetti";
import { MedalProgress } from "@/components/motion/medal-progress";
import { Button } from "@/components/ui/button";
import { formatKm } from "@/lib/utils/format";
import { CELEBRATION_TITLE } from "@/lib/utils/milestone-message";
import type { MarcoPercentual, PainelDetalhe } from "@/types/painel.interface";

interface CelebrationDialogProps {
  painel: PainelDetalhe;
  milestone: MarcoPercentual | null;
  onClose: () => void;
  onShare: () => void;
}

export function CelebrationDialog({ painel, milestone, onClose, onShare }: CelebrationDialogProps) {
  const { progresso, desafio } = painel;
  return (
    <Dialog.Root open={milestone !== null} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Content className="bg-background fixed inset-0 z-50 overflow-x-hidden overflow-y-auto text-white">
          <Confetti />
          <div className="mx-auto flex min-h-full max-w-md flex-col items-center justify-center gap-4 p-6 text-center">
            <motion.div variants={medalSpinVariants} initial="hidden" animate="visible" className="w-[min(58vw,230px)]">
              <MedalProgress percent={progresso.percentual} ilustracao={desafio.capa.ilustracao} className="w-full" />
            </motion.div>
            <motion.div variants={popVariants} custom={0.3} initial="hidden" animate="visible">
              <Dialog.Title className="display text-[50px] text-balance">{milestone && CELEBRATION_TITLE[milestone]}</Dialog.Title>
            </motion.div>
            <Dialog.Description className="text-lg">
              {milestone === 100
                ? `Você completou os ${formatKm(progresso.metaMetros)} do ${desafio.nome}.`
                : `Já são ${formatKm(progresso.distanciaMetros)}. A medalha está cada vez mais acesa.`}
            </Dialog.Description>
            <Button block className="mt-3" onClick={onShare}>
              <Share2 aria-hidden="true" /> Compartilhar conquista
            </Button>
            <Button block variant="outline" onClick={onClose}>
              Continuar
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
