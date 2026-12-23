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
  const { tab, setTab, allDesafios, setAllDesafios } = useRelatorioStore();
  return (
    <>
      <Segmented label="Relatórios" options={TABS} value={tab} onChange={setTab} />
      <DesafioScope allOption={tab === "entregas" ? { isActive: allDesafios, onChange: setAllDesafios } : undefined}>
        {(desafio) => {
          if (tab === "exportacoes") return <ExportCards desafioId={desafio.id} />;
          const desafioId = allDesafios ? undefined : desafio.id;
          return <EntregasReport key={desafioId ?? "todos"} desafioId={desafioId} />;
        }}
      </DesafioScope>
    </>
  );
}
