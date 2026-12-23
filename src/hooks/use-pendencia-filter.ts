"use client";

import type { PendenciaTipo } from "@/enums/pendencia-tipo.enum";
import { DIAS_SEM_PAGAR } from "@/lib/utils/unpaid";
import { useCompraComboFilterStore } from "@/stores/compra-combo-filter.store";
import { useInscricaoFilterStore } from "@/stores/inscricao-filter.store";
import { usePedidoFilterStore } from "@/stores/pedido-filter.store";
import { useRelatorioStore } from "@/stores/relatorio.store";
import { useStockFilterStore } from "@/stores/stock-filter.store";

/** Prepara a lista que a pendência abre. Filtro antigo sai, senão a quantidade não bate. */
export function usePendenciaFilter() {
  const inscricoes = useInscricaoFilterStore();
  const { setFilter: setComprasFilter } = useCompraComboFilterStore();
  const pedidos = usePedidoFilterStore();
  const relatorio = useRelatorioStore();
  const stock = useStockFilterStore();

  const openPedidos = (filter: Parameters<typeof pedidos.patch>[0]) => {
    pedidos.clear();
    pedidos.patch({ status: undefined, ...filter });
    stock.setLojaTab("pedidos");
  };

  const prepare: Record<PendenciaTipo, () => void> = {
    inscricoes_sem_pagar: () => {
      inscricoes.clear();
      inscricoes.patch({ status: "aguardando_pagamento", semPagarDias: DIAS_SEM_PAGAR[0] });
    },
    combos_sem_pagar: () => setComprasFilter({ status: "aguardando_pagamento", semPagarDias: DIAS_SEM_PAGAR[0] }),
    pedidos_sem_pagar: () => openPedidos({ status: "aguardando", semPagarDias: DIAS_SEM_PAGAR[0] }),
    pedidos_para_separar: () => openPedidos({ status: "pago" }),
    medalhas_para_enviar: () => {
      relatorio.clear();
      relatorio.patch({ situacao: "concluido", status: "pendente" });
      relatorio.setAllDesafios(true);
      relatorio.setTab("entregas");
    },
    cadastros_para_conferir: () => {},
    medalhas_acabando: () => stock.setOnlyLowMedals(true),
    produtos_acabando: () => {
      stock.setLojaTab("produtos");
      stock.setOnlyLowProducts(true);
    },
  };
  return (tipo: PendenciaTipo) => prepare[tipo]();
}
