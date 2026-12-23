"use client";

import { AnimatePresence } from "motion/react";
import { SectionTitle } from "@/components/ui/section-title";
import type { RegistroKm } from "@/types/painel.interface";
import { RunItem } from "./run-item";

interface RunHistoryProps {
  registros: RegistroKm[];
  canEdit: boolean;
  onEdit: (registro: RegistroKm) => void;
  onDelete: (registro: RegistroKm) => void;
}

export function RunHistory({ registros, canEdit, onEdit, onDelete }: RunHistoryProps) {
  return (
    <section className="flex flex-col gap-2.5">
      <SectionTitle className="text-[28px]">Histórico</SectionTitle>
      {registros.length ? (
        <ul className="flex flex-col gap-2">
          <AnimatePresence initial={false}>
            {registros.map((registro) => (
              <RunItem key={registro.id} registro={registro} canEdit={canEdit} onEdit={() => onEdit(registro)} onDelete={() => onDelete(registro)} />
            ))}
          </AnimatePresence>
        </ul>
      ) : (
        <p className="text-muted">Nenhum treino ainda. O primeiro km já acende a medalha.</p>
      )}
    </section>
  );
}
