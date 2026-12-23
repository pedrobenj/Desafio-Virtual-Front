"use client";

import { DesafioScope } from "@/components/admin/desafio-scope";
import { Segmented } from "@/components/ui/segmented";
import { useRelatorioStore } from "@/stores/relatorio.store";
import { EntregasReport } from "./entregas-report";
import { ExportCards } from "./export-cards";

const TABS = [
  { value: "exportacoes", label: "Planilhas" },
  { value: "entregas", label: "Entregas" },
] as const;

export function RelatoriosView() {
  const { tab, setTab } = useRelatorioStore();
  return (
    <>
      <Segmented label="Relatórios" options={TABS} value={tab} onChange={setTab} />
      <DesafioScope>
        {(desafio) => (tab === "exportacoes" ? <ExportCards desafioId={desafio.id} /> : <EntregasReport key={desafio.id} desafioId={desafio.id} />)}
      </DesafioScope>
    </>
  );
}
