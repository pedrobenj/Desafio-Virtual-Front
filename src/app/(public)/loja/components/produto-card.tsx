"use client";

import { Minus, Plus } from "lucide-react";
import { motion } from "motion/react";
import { popVariants } from "@/animations/celebration.animation";
import { ProductArt } from "@/components/brand/product-art";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/utils/format";
import { useCartStore } from "@/stores/cart.store";
import type { ProdutoVitrine } from "@/types/loja.interface";

interface ProdutoCardProps {
  produto: ProdutoVitrine;
  order: number;
}

export function ProdutoCard({ produto, order }: ProdutoCardProps) {
  const quantity = useCartStore((state) => state.quantities[produto.id] ?? 0);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const isSoldOut = produto.disponiveis === 0;
  return (
    <RevealOnScroll as="li" order={order} className="bg-surface rounded-card flex items-center gap-4 p-[18px]">
      <ProductArt ilustracao={produto.ilustracao} />
      <div className="min-w-0 flex-1">
        <strong className="display block text-2xl leading-none">{produto.nome}</strong>
        <span className="text-muted">{formatMoney(produto.precoCentavos)}</span>
        {quantity === 0 ? (
          <Button block variant="outline" size="sm" className="mt-2.5" disabled={isSoldOut} onClick={() => setQuantity(produto.id, 1)}>
            {isSoldOut ? "Esgotado" : "Adicionar"}
          </Button>
        ) : (
          <div role="group" aria-label={`Quantidade de ${produto.nome}`} className="mt-2.5 flex items-center justify-between gap-2">
            <Button variant="soft" size="icon" aria-label="Tirar um" onClick={() => setQuantity(produto.id, quantity - 1)}>
              <Minus aria-hidden="true" />
            </Button>
            <strong aria-live="polite" className="text-xl tabular-nums">
              <motion.span key={quantity} variants={popVariants} initial="hidden" animate="visible" className="inline-block">
                {quantity}
              </motion.span>
            </strong>
            <Button variant="soft" size="icon" aria-label="Colocar mais um" disabled={quantity >= Math.min(20, produto.disponiveis)} onClick={() => setQuantity(produto.id, quantity + 1)}>
              <Plus aria-hidden="true" />
            </Button>
          </div>
        )}
      </div>
    </RevealOnScroll>
  );
}
