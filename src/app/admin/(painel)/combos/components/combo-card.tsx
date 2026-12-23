"use client";

import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { deleteComboAction, saveComboAction } from "@/app/actions/admin-vendas.actions";
import { ProductArt } from "@/components/brand/product-art";
import { AnimatedItem } from "@/components/motion/animated-item";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { SwitchRow } from "@/components/ui/switch-row";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { formatMoney, pluralize } from "@/lib/utils/format";
import { queryKeys } from "@/lib/utils/query-keys";
import type { Combo } from "@/types/venda.interface";

interface ComboCardProps {
  combo: Combo;
  onEdit: () => void;
}

export function ComboCard({ combo, onEdit }: ComboCardProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const { id, nome, desafios, precoCentavos } = combo;
  const invalidate = queryKeys.admin.all;
  const toggle = useActionMutation(
    (ativo: boolean) => saveComboAction(id, { nome, desafioIds: desafios.map((desafio) => desafio.id), precoCentavos, ativo }),
    { invalidate, successMessage: (data) => (data.ativo ? "Combo à venda." : "Combo pausado.") },
  );
  const remove = useActionMutation(() => deleteComboAction(id), {
    invalidate,
    successMessage: "Combo excluído.",
    onSuccess: () => setIsConfirming(false),
    onError: () => setIsConfirming(false),
  });
  return (
    <AnimatedItem className="bg-surface rounded-card flex flex-col gap-3 p-4 shadow-[0_1px_0_var(--edge)]">
      <div className="flex -space-x-3" aria-hidden="true">
        {desafios.map((desafio) => (
          <ProductArt key={desafio.id} ilustracao={desafio.ilustracao} className="size-16 border-4" />
        ))}
      </div>
      <div className="flex-1">
        <h2 className="display text-2xl">{nome}</h2>
        <p className="text-muted">{desafios.map((desafio) => desafio.nome).join(", ")}</p>
      </div>
      <p>
        <strong className="display text-3xl">{formatMoney(precoCentavos)}</strong>
        <span className="text-muted block">
          {combo.economiaCentavos > 0 && `Economia de ${formatMoney(combo.economiaCentavos)}. `}
          {pluralize(combo.vendasPagas, "venda paga", "vendas pagas")}.
        </span>
      </p>
      <SwitchRow label="À venda" checked={toggle.isPending ? toggle.variables : combo.ativo} disabled={toggle.isPending} onCheckedChange={(next) => toggle.mutate(next)} />
      <div className="flex gap-2">
        <Button variant="outline" size="md" className="flex-1" onClick={onEdit}>
          <Pencil aria-hidden="true" /> Editar
        </Button>
        <Button variant="soft" size="icon" className="text-danger" aria-label={`Excluir ${nome}`} onClick={() => setIsConfirming(true)}>
          <Trash2 aria-hidden="true" />
        </Button>
      </div>
      <ConfirmDialog
        open={isConfirming}
        onOpenChange={setIsConfirming}
        title="Excluir combo?"
        description="As compras já feitas e as inscrições delas continuam valendo."
        confirmLabel="Excluir combo"
        isDestructive
        isLoading={remove.isPending}
        onConfirm={() => remove.mutate(undefined)}
      />
    </AnimatedItem>
  );
}
