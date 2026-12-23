"use client";

import { ArrowDown, ArrowUp, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  deletePatrocinadorAction,
  movePatrocinadorAction,
  savePatrocinadorAction,
} from "@/app/actions/admin-patrocinadores.actions";
import { AnimatedItem } from "@/components/motion/animated-item";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { SwitchRow } from "@/components/ui/switch-row";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { queryKeys } from "@/lib/utils/query-keys";
import type { MoverPatrocinadorRequest, PatrocinadorAdmin } from "@/types/patrocinador.interface";

interface PatrocinadorCardProps {
  patrocinador: PatrocinadorAdmin;
  isFirst: boolean;
  isLast: boolean;
  onEdit: () => void;
}

export function PatrocinadorCard({ patrocinador, isFirst, isLast, onEdit }: PatrocinadorCardProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const { id, nome, nivel, logoUrl, siteUrl, ativo } = patrocinador;
  const invalidate = queryKeys.admin.patrocinadores;
  const move = useActionMutation((direcao: MoverPatrocinadorRequest["direcao"]) => movePatrocinadorAction(id, { direcao }), { invalidate });
  const toggle = useActionMutation(
    (next: boolean) => savePatrocinadorAction(id, { nome, nivel, siteUrl, logoArquivoId: null, ativo: next }),
    { invalidate, successMessage: (data) => (data.ativo ? `${nome} aparece no site.` : `${nome} saiu do site.`) },
  );
  const remove = useActionMutation(() => deletePatrocinadorAction(id), {
    invalidate,
    successMessage: "Patrocinador excluído.",
    onSuccess: () => setIsConfirming(false),
    onError: () => setIsConfirming(false),
  });
  return (
    <AnimatedItem className="bg-surface rounded-card flex flex-col gap-3 p-4 shadow-[0_1px_0_var(--edge)]">
      <div className="flex items-center gap-3">
        {logoUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logoUrl} alt="" className="size-14 flex-none object-contain" />
        )}
        <div className="min-w-0 flex-1">
          <strong className="display block text-2xl">{nome}</strong>
          <span className="text-muted block truncate">{siteUrl ? new URL(siteUrl).hostname : "Sem site"}</span>
        </div>
      </div>
      <SwitchRow label="Mostrar no site" checked={toggle.isPending ? toggle.variables : ativo} disabled={toggle.isPending} onCheckedChange={(next) => toggle.mutate(next)} />
      <div className="flex gap-2">
        <Button variant="outline" size="sm" className="flex-1" onClick={onEdit}>
          <Pencil aria-hidden="true" /> Editar
        </Button>
        <Button variant="soft" size="icon" aria-label={`Subir ${nome}`} disabled={isFirst || move.isPending} onClick={() => move.mutate("subir")}>
          <ArrowUp aria-hidden="true" />
        </Button>
        <Button variant="soft" size="icon" aria-label={`Descer ${nome}`} disabled={isLast || move.isPending} onClick={() => move.mutate("descer")}>
          <ArrowDown aria-hidden="true" />
        </Button>
        <Button variant="soft" size="icon" className="text-danger" aria-label={`Excluir ${nome}`} onClick={() => setIsConfirming(true)}>
          <Trash2 aria-hidden="true" />
        </Button>
      </div>
      <ConfirmDialog
        open={isConfirming}
        onOpenChange={setIsConfirming}
        title="Excluir patrocinador?"
        description={`${nome} sai do site e do cadastro. Para tirar só do site, desligue "Mostrar no site".`}
        confirmLabel="Excluir patrocinador"
        isDestructive
        isLoading={remove.isPending}
        onConfirm={() => remove.mutate(undefined)}
      />
    </AnimatedItem>
  );
}
