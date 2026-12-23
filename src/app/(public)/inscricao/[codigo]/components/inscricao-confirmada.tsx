"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { medalSpinVariants } from "@/animations/celebration.animation";
import { Medal } from "@/components/brand/medal";
import { Confetti } from "@/components/motion/confetti";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { formatKm } from "@/lib/utils/format";
import type { InscricaoPublica } from "@/types/inscricao.interface";

interface InscricaoConfirmadaProps {
  inscricao: InscricaoPublica;
}

export function InscricaoConfirmada({ inscricao }: InscricaoConfirmadaProps) {
  return (
    <div className="flex flex-col items-center gap-4 text-center" role="status">
      <Confetti />
      <motion.div variants={medalSpinVariants} initial="hidden" animate="visible" className="w-52">
        <Medal ilustracao={inscricao.desafio.capa.ilustracao} className="w-full" />
      </motion.div>
      <Reveal order={3} className="flex flex-col gap-2">
        <h1 className="display text-[44px] text-balance">Inscrição confirmada!</h1>
        <p className="text-muted text-[17px]">
          {inscricao.primeiroNome}, sua meta é {formatKm(inscricao.metaMetros)} no {inscricao.desafio.nome}. Agora é só
          acompanhar pelo WhatsApp que você cadastrou.
        </p>
      </Reveal>
      <Button asChild block className="mt-3">
        <Link href="/consulta">Ver meu painel</Link>
      </Button>
    </div>
  );
}
