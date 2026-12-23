"use client";

import { ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { formatMoney, pluralize } from "@/lib/utils/format";
import { useInscricaoFilterStore } from "@/stores/inscricao-filter.store";
import type { Faturamento } from "@/types/venda.interface";

interface AguardandoCardProps {
  aguardando: Faturamento["aguardando"];
}

export function AguardandoCard({ aguardando }: AguardandoCardProps) {
  const router = useRouter();
  const { clear, patch } = useInscricaoFilterStore();
  return (
    <button
      type="button"
      onClick={() => {
        clear();
        patch({ status: "aguardando_pagamento" });
        router.push("/admin/inscricoes");
      }}
      className="bg-warning-soft text-warning-ink rounded-control flex min-h-14 w-full items-center justify-between gap-3 px-4 py-2 text-left font-semibold"
    >
      {pluralize(aguardando.inscricoes, "inscrição aguardando pagamento", "inscrições aguardando pagamento")}: {formatMoney(aguardando.totalCentavos)}
      <ChevronRight className="size-5 flex-none" aria-hidden="true" />
    </button>
  );
}
