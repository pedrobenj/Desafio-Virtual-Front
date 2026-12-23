import "server-only";
import type { PendenciaTipo } from "@/enums/pendencia-tipo.enum";
import type { Pendencia } from "@/types/pendencia.interface";
import { all, route } from "../http";
import { DIAS_PAGAMENTO_PARADO, isMedalLow, isProductLow } from "../rules";
import { store } from "../store";
import { filterInscricoes } from "./inscricoes";
import { pendingReviews } from "./participantes";
import { listEntregas } from "./resultados";
import { listComprasCombo, listPedidos } from "./vendas";

const count = (tipo: PendenciaTipo, quantidade: number, valorCentavos: number | null = null): Pendencia => ({ tipo, quantidade, valorCentavos });

/** Cada número sai do mesmo filtro da lista que ele abre. */
export const pendenciasRoutes = [
  route("GET /admin/pendencias", { auth: "admin" }, () => {
    const inscricoes = filterInscricoes({ semPagarDias: DIAS_PAGAMENTO_PARADO });
    const combos = listComprasCombo({ semPagarDias: DIAS_PAGAMENTO_PARADO });
    const pedidos = listPedidos({ semPagarDias: DIAS_PAGAMENTO_PARADO }).items;
    return all([
      count("inscricoes_sem_pagar", inscricoes.length, inscricoes.reduce((sum, item) => sum + item.valorCentavos, 0)),
      count("combos_sem_pagar", combos.length, combos.reduce((sum, item) => sum + item.valorCentavos, 0)),
      count("pedidos_sem_pagar", pedidos.length, pedidos.reduce((sum, item) => sum + item.totalCentavos, 0)),
      count("pedidos_para_separar", listPedidos({ status: "pago" }).items.length),
      count("medalhas_para_enviar", listEntregas({ situacao: "concluido", status: "pendente" }).items.length),
      count("cadastros_para_conferir", pendingReviews().length),
      count("medalhas_acabando", store().desafios.filter(isMedalLow).length),
      count("produtos_acabando", store().produtos.filter(isProductLow).length),
    ]);
  }),
];
