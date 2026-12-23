"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useEffect } from "react";
import { popVariants } from "@/animations/celebration.animation";
import { Medal } from "@/components/brand/medal";
import { Confetti } from "@/components/motion/confetti";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { formatKm } from "@/lib/utils/format";
import type { CompraComboPublica } from "@/types/combo-publico.interface";

interface ComboConfirmadoProps {
  compra: CompraComboPublica;
}

export function ComboConfirmado({ compra }: ComboConfirmadoProps) {
  // Quem estava no fim da tela de pagamento precisa ver o título.
  useEffect(() => window.scrollTo({ top: 0 }), []);
  return (
    <div className="flex flex-col items-center gap-4 text-center" role="status">
      <Confetti />
      <Reveal className="flex flex-col gap-2">
        <h1 className="display text-[44px] text-balance">Você está em todos!</h1>
        <p className="text-muted text-[17px]">
          {compra.primeiroNome}, o combo {compra.comboNome} está pago. Acompanhe cada desafio pelo WhatsApp que você cadastrou.
        </p>
      </Reveal>
      <ul className="flex flex-wrap justify-center gap-4">
        {compra.itens.map((item, index) => (
          <motion.li key={item.desafio.slug} custom={0.2 + index * 0.2} variants={popVariants} initial="hidden" animate="visible" className="w-36">
            <Medal ilustracao={item.desafio.capa.ilustracao} label={`Medalha do ${item.desafio.nome}`} className="w-full" />
            <strong className="mt-2 block leading-tight">{item.desafio.nome}</strong>
            <span className="text-muted">{formatKm(item.metaMetros)}</span>
          </motion.li>
        ))}
      </ul>
      <Button asChild block className="mt-3">
        <Link href="/consulta">Ver meu painel</Link>
      </Button>
    </div>
  );
}
