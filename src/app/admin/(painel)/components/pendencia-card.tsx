"use client";

import { ChevronRight, ClipboardCheck, Hourglass, Layers, Medal, Package, PackageOpen, Send, ShoppingBag, type LucideIcon } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { PENDENCIA_TIPO_LABEL, type PendenciaTipo } from "@/enums/pendencia-tipo.enum";
import { usePendenciaFilter } from "@/hooks/use-pendencia-filter";
import { formatMoney, formatNumber } from "@/lib/utils/format";
import type { Pendencia } from "@/types/pendencia.interface";

const VIEW: Record<PendenciaTipo, { href: Route; icon: LucideIcon; text: string }> = {
  inscricoes_sem_pagar: { href: "/admin/inscricoes", icon: Hourglass, text: "Há 2 dias ou mais" },
  combos_sem_pagar: { href: "/admin/compras-de-combos", icon: Layers, text: "Há 2 dias ou mais" },
  pedidos_sem_pagar: { href: "/admin/loja", icon: ShoppingBag, text: "Há 2 dias ou mais" },
  pedidos_para_separar: { href: "/admin/loja", icon: Package, text: "Já pagos, esperando na loja" },
  medalhas_para_enviar: { href: "/admin/relatorios", icon: Send, text: "De quem já concluiu a meta" },
  cadastros_para_conferir: { href: "/admin/conferencia", icon: ClipboardCheck, text: "Cidade, CEP ou nome com problema" },
  medalhas_acabando: { href: "/admin/medalhas", icon: Medal, text: "Desafios com poucas livres ou em falta" },
  produtos_acabando: { href: "/admin/loja", icon: PackageOpen, text: "À venda, com 5 unidades ou menos" },
};

interface PendenciaCardProps {
  pendencia: Pendencia;
}

export function PendenciaCard({ pendencia: { tipo, quantidade, valorCentavos } }: PendenciaCardProps) {
  const prepareFilter = usePendenciaFilter();
  const { href, icon: Icon, text } = VIEW[tipo];
  return (
    <li>
      <Link href={href} onClick={() => prepareFilter(tipo)} className="bg-surface rounded-card flex h-full min-h-24 items-center gap-3.5 p-4 shadow-[0_1px_0_var(--edge)]">
        <span className="bg-surface-muted grid size-12 flex-none place-items-center rounded-2xl">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <strong className="block text-lg leading-tight">{PENDENCIA_TIPO_LABEL[tipo]}</strong>
          <span className="text-muted block text-[15px]">
            {text}
            {valorCentavos !== null && `, ${formatMoney(valorCentavos)} a receber`}
          </span>
        </span>
        <strong className="display flex-none text-[34px] leading-none tabular-nums">{formatNumber(quantidade)}</strong>
        <ChevronRight className="text-muted size-5 flex-none" aria-hidden="true" />
      </Link>
    </li>
  );
}
