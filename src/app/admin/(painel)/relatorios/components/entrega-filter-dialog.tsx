"use client";

import { FilterSelect } from "@/components/admin/filter-select";
import { Button } from "@/components/ui/button";
import { ResponsiveDialog } from "@/components/ui/responsive-dialog";
import { ENTREGA_STATUS, ENTREGA_STATUS_LABEL } from "@/enums/entrega-status.enum";
import { FORMA_ENTREGA, FORMA_ENTREGA_LABEL } from "@/enums/forma-entrega.enum";
import { SITUACAO_PARTICIPACAO, SITUACAO_PARTICIPACAO_LABEL } from "@/enums/situacao-participacao.enum";
import { pluralize } from "@/lib/utils/format";
import { toOptions } from "@/lib/utils/to-options";
import { useRelatorioStore } from "@/stores/relatorio.store";

interface EntregaFilterDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cidades: string[];
  ufs: string[];
  total?: number;
}

const same = (value: string) => ({ value, label: value });

export function EntregaFilterDialog({ open, onOpenChange, cidades, ufs, total }: EntregaFilterDialogProps) {
  const { filter, patch, clear } = useRelatorioStore();
  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange} title="Filtros">
      <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3">
        <FilterSelect label="Estado" placeholder="Todos" value={filter.uf} options={ufs.map(same)} onChange={(uf) => patch({ uf, cidade: undefined })} />
        <FilterSelect label="Cidade" value={filter.cidade} options={cidades.map(same)} onChange={(cidade) => patch({ cidade })} />
      </div>
      <FilterSelect label="Situação" value={filter.situacao} options={toOptions(SITUACAO_PARTICIPACAO, SITUACAO_PARTICIPACAO_LABEL)} onChange={(situacao) => patch({ situacao })} />
      <FilterSelect label="Etapa da entrega" value={filter.status} options={toOptions(ENTREGA_STATUS, ENTREGA_STATUS_LABEL)} onChange={(status) => patch({ status })} />
      <FilterSelect label="Forma de entrega" value={filter.forma} options={toOptions(FORMA_ENTREGA, FORMA_ENTREGA_LABEL)} onChange={(forma) => patch({ forma })} />
      <Button block onClick={() => onOpenChange(false)}>
        {total === undefined ? "Ver lista" : `Ver ${pluralize(total, "pessoa", "pessoas")}`}
      </Button>
      <Button block variant="outline" size="md" onClick={clear}>
        Limpar filtros
      </Button>
    </ResponsiveDialog>
  );
}
