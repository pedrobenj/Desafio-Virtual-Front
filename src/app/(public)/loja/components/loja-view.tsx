"use client";

import { ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/utils/format";
import { useCartStore } from "@/stores/cart.store";
import type { ProdutoVitrine } from "@/types/loja.interface";
import { CheckoutDialog } from "./checkout-dialog";
import { ProdutoCard } from "./produto-card";

interface LojaViewProps {
  produtos: ProdutoVitrine[];
}

export function LojaView({ produtos }: LojaViewProps) {
  const quantities = useCartStore((state) => state.quantities);
  const [isOpen, setIsOpen] = useState(false);
  const itens = produtos.flatMap((produto) => {
    const quantidade = quantities[produto.id] ?? 0;
    return quantidade ? [{ produto, quantidade }] : [];
  });
  // Só para mostrar: o total cobrado é calculado pela API.
  const subtotal = itens.reduce((sum, item) => sum + item.produto.precoCentavos * item.quantidade, 0);
  return (
    <>
      <ul className="grid gap-3 sm:grid-cols-2">
        {produtos.map((produto, index) => (
          <ProdutoCard key={produto.id} order={index} produto={produto} />
        ))}
      </ul>
      {itens.length > 0 && (
        <div className="animate-rise sticky bottom-24 z-20 md:bottom-6">
          <Button block className="justify-between shadow-xl" onClick={() => setIsOpen(true)}>
            <span className="flex items-center gap-2.5">
              <ShoppingBag aria-hidden="true" /> Fazer pedido
            </span>
            <span>{formatMoney(subtotal)}</span>
          </Button>
        </div>
      )}
      <CheckoutDialog open={isOpen} onOpenChange={setIsOpen} itens={itens} />
    </>
  );
}
