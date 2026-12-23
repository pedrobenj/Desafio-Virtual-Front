"use client";

import { Pencil } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { popVariants } from "@/animations/celebration.animation";
import { updatePremioAction } from "@/app/actions/admin-resultados.actions";
import { SwitchRow } from "@/components/ui/switch-row";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { cn } from "@/lib/utils/cn";
import { formatKm } from "@/lib/utils/format";
import { queryKeys } from "@/lib/utils/query-keys";
import type { Colocado, Premiacao } from "@/types/resultado.interface";
import { PremioDialog } from "./premio-dialog";

const MEDAL: Record<number, string> = {
  1: "bg-highlight",
  2: "bg-silver",
  3: "bg-bronze",
};

interface ColocadoCardProps {
  colocado: Colocado;
  premiacao: Premiacao;
  /** Segundos até aparecer: do último ao primeiro lugar. */
  delay: number;
}

export function ColocadoCard({ colocado, premiacao, delay }: ColocadoCardProps) {
  const reduced = useReducedMotion();
  const [isEditing, setIsEditing] = useState(false);
  const { metaMetros, modalidade, desafio } = premiacao;
  const deliver = useActionMutation(
    (entregue: boolean) =>
      updatePremioAction(desafio.id, colocado.posicao, {
        metaMetros,
        modalidade,
        entregue,
      }),
    {
      invalidate: queryKeys.admin.all,
      successMessage: (_data, entregue) => (entregue ? "Prêmio entregue." : "Prêmio a entregar."),
    },
  );
  return (
    <motion.li
      variants={popVariants}
      custom={reduced ? 0 : delay}
      initial="hidden"
      animate="visible"
      className="bg-surface rounded-card flex flex-col gap-3 p-4 shadow-[0_1px_0_var(--edge)]"
    >
      <div className="flex items-center gap-3">
        <span className={cn("display text-brand-dark grid size-13 flex-none place-items-center rounded-full text-2xl", MEDAL[colocado.posicao])}>
          {colocado.posicao}º
        </span>
        <span className="min-w-0">
          <strong className="block text-lg leading-tight">{colocado.nome}</strong>
          <span className="text-muted">{formatKm(colocado.distanciaMetros, 1)}</span>
        </span>
      </div>
      <button
        type="button"
        aria-label={`Prêmio do ${colocado.posicao}º lugar: ${colocado.premio}. Editar`}
        onClick={() => setIsEditing(true)}
        className="bg-surface-muted rounded-control flex min-h-14 items-center justify-between gap-3 px-4 py-2 text-left"
      >
        <span className="min-w-0">
          <span className="text-muted block text-[15px]">Prêmio</span>
          <strong>{colocado.premio}</strong>
        </span>
        <Pencil className="size-5 flex-none" aria-hidden="true" />
      </button>
      {desafio.status === "finalizado" ? (
        <SwitchRow
          label="Prêmio entregue"
          checked={deliver.isPending ? deliver.variables : colocado.entregue}
          disabled={deliver.isPending}
          onCheckedChange={(entregue) => deliver.mutate(entregue)}
        />
      ) : (
        <p className="text-muted text-[15px]">A entrega é liberada quando o desafio terminar.</p>
      )}
      {isEditing && <PremioDialog colocado={colocado} premiacao={premiacao} onClose={() => setIsEditing(false)} />}
    </motion.li>
  );
}
