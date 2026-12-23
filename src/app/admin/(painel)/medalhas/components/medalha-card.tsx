"use client";

import { Pencil } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { updateMedalhaAction } from "@/app/actions/admin-vendas.actions";
import { ProductArt } from "@/components/brand/product-art";
import { CountUp } from "@/components/motion/count-up";
import { ProgressBar } from "@/components/motion/progress-bar";
import { Button } from "@/components/ui/button";
import { SwitchRow } from "@/components/ui/switch-row";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { cn } from "@/lib/utils/cn";
import { formatMoney, formatNumber } from "@/lib/utils/format";
import { queryKeys } from "@/lib/utils/query-keys";
import type { Medalha } from "@/types/venda.interface";
import { MedalhaDialog } from "./medalha-dialog";

/** Abaixo desta fatia livre, o estoque chama atenção uma vez. */
const LOW_STOCK = 0.1;

interface MedalhaCardProps {
  medalha: Medalha;
}

export function MedalhaCard({ medalha }: MedalhaCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const { desafioId, nome, produzidas, reservadas, livres, faltam } = medalha;
  const isLow = faltam > 0 || livres <= produzidas * LOW_STOCK;
  const toggle = useActionMutation((vendaAvulsa: boolean) => updateMedalhaAction(desafioId, { vendaAvulsa }), {
    invalidate: queryKeys.admin.all,
    successMessage: (data) => (data.vendaAvulsa ? "Medalha à venda na loja." : "Medalha fora da loja."),
  });
  return (
    <li className="bg-surface rounded-card flex flex-col gap-3 p-4 shadow-[0_1px_0_var(--edge)]">
      <div className="flex items-center gap-3">
        <ProductArt ilustracao={medalha.ilustracao} className="size-[72px]" />
        <div className="min-w-0">
          <h2 className="display text-2xl">{nome}</h2>
          <p className="text-muted">Avulsa: {formatMoney(medalha.precoCentavos)}</p>
        </div>
      </div>
      <ProgressBar value={produzidas ? (reservadas / produzidas) * 100 : 0} label={`Reservadas de ${nome}`} barClassName="bg-chart" />
      <p>
        <CountUp onlyOnChange value={reservadas} format={(value) => formatNumber(Math.round(value))} /> reservadas de{" "}
        <CountUp onlyOnChange value={produzidas} format={(value) => formatNumber(Math.round(value))} /> produzidas.{" "}
        <motion.strong key={String(isLow)} animate={isLow ? { scale: [1, 1.12, 1] } : undefined} transition={{ duration: 0.5, delay: 0.3 }} className={cn("inline-block origin-left", faltam && "text-danger")}>
          {faltam ? `Faltam ${formatNumber(faltam)}.` : `Livres: ${formatNumber(livres)}.`}
        </motion.strong>
      </p>
      <SwitchRow
        label="Vender avulsa na loja"
        checked={toggle.isPending ? toggle.variables : medalha.vendaAvulsa}
        disabled={toggle.isPending || (livres === 0 && !medalha.vendaAvulsa)}
        onCheckedChange={(next) => toggle.mutate(next)}
      />
      <Button variant="outline" size="md" className="mt-auto" onClick={() => setIsEditing(true)}>
        <Pencil aria-hidden="true" /> Estoque e preço
      </Button>
      {isEditing && <MedalhaDialog medalha={medalha} onClose={() => setIsEditing(false)} />}
    </li>
  );
}
