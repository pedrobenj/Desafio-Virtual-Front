"use client";

import { Camera, Pencil, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { formatDayShort, formatKm } from "@/lib/utils/format";
import type { RegistroKm } from "@/types/painel.interface";

interface RunItemProps {
  registro: RegistroKm;
  canEdit: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

export function RunItem({ registro, canEdit, onEdit, onDelete }: RunItemProps) {
  const label = `${formatKm(registro.distanciaMetros)} de ${formatDayShort(registro.data)}`;
  return (
    <motion.li
      layout="position"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.2 }}
      className="bg-surface rounded-card flex items-center gap-2 py-2.5 pr-2.5 pl-4"
    >
      <div className="min-w-0 flex-1">
        <strong className="display text-[26px] leading-none">{formatKm(registro.distanciaMetros)}</strong>
        <p className="text-muted text-[15px]">
          {formatDayShort(registro.data)}, total {formatKm(registro.acumuladoMetros)}
          {registro.temFoto && (
            <>
              {" "}
              <Camera className="inline size-4" aria-label="Com foto" />
            </>
          )}
        </p>
        {registro.observacao && <p className="text-[15px]">{registro.observacao}</p>}
      </div>
      {canEdit && (
        <>
          <Button variant="soft" size="icon" aria-label={`Editar treino: ${label}`} onClick={onEdit}>
            <Pencil aria-hidden="true" />
          </Button>
          <Button variant="soft" size="icon" className="text-danger" aria-label={`Excluir treino: ${label}`} onClick={onDelete}>
            <Trash2 aria-hidden="true" />
          </Button>
        </>
      )}
    </motion.li>
  );
}
