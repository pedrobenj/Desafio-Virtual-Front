"use client";

import { useState } from "react";
import { ResponsiveDialog } from "@/components/ui/responsive-dialog";
import { useCartStore } from "@/stores/cart.store";
import type { PedidoPublico, ProdutoVitrine } from "@/types/loja.interface";
import { CheckoutForm } from "./checkout-form";
import { PedidoStatusView } from "./pedido-status-view";

interface CheckoutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  itens: { produto: ProdutoVitrine; quantidade: number }[];
}

export function CheckoutDialog({ open, onOpenChange, itens }: CheckoutDialogProps) {
  const [pedido, setPedido] = useState<PedidoPublico | null>(null);
  const clear = useCartStore((state) => state.clear);
  const close = (next: boolean) => {
    onOpenChange(next);
    if (!next) setPedido(null);
  };
  return (
    <ResponsiveDialog open={open} onOpenChange={close} title={pedido ? "Seu pedido" : "Fazer pedido"}>
      {pedido ? (
        <PedidoStatusView initial={pedido} onClose={() => close(false)} />
      ) : (
        <CheckoutForm
          itens={itens}
          onCreated={(created) => {
            clear();
            if (created.cobranca?.urlCheckout) window.location.assign(created.cobranca.urlCheckout);
            else setPedido(created);
          }}
        />
      )}
    </ResponsiveDialog>
  );
}
