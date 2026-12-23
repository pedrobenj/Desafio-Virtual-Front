"use client";

import { AnimatePresence } from "motion/react";
import { SectionTitle } from "@/components/ui/section-title";
import { NIVEL_PATROCINIO_LABEL, type NivelPatrocinio } from "@/enums/nivel-patrocinio.enum";
import type { PatrocinadorAdmin } from "@/types/patrocinador.interface";
import { PatrocinadorCard } from "./patrocinador-card";

interface PatrocinadorGroupProps {
  nivel: NivelPatrocinio;
  patrocinadores: PatrocinadorAdmin[];
  onEdit: (patrocinador: PatrocinadorAdmin) => void;
}

export function PatrocinadorGroup({ nivel, patrocinadores, onEdit }: PatrocinadorGroupProps) {
  if (!patrocinadores.length) return null;
  return (
    <section className="flex flex-col gap-3">
      <SectionTitle>{NIVEL_PATROCINIO_LABEL[nivel]}</SectionTitle>
      <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence initial={false}>
          {patrocinadores.map((patrocinador, index) => (
            <PatrocinadorCard
              key={patrocinador.id}
              patrocinador={patrocinador}
              isFirst={index === 0}
              isLast={index === patrocinadores.length - 1}
              onEdit={() => onEdit(patrocinador)}
            />
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}
