"use client";

import { REGIAO, REGIAO_LABEL, type Regiao } from "@/enums/regiao.enum";
import { toOptions } from "@/lib/utils/to-options";
import { estadoOptions, regiaoOf } from "@/lib/utils/uf";
import { FilterSelect } from "./filter-select";

interface Place {
  regiao?: Regiao;
  uf?: string;
  cidade?: string;
}

interface PlaceFilterProps {
  value: Place;
  /** Só as cidades que têm alguém, já dentro da região e do estado escolhidos. */
  cidades: string[];
  onChange: (place: Place) => void;
}

/** Região, estado e cidade. Trocar o maior limpa os menores que não combinam. */
export function PlaceFilter({ value: { regiao, uf, cidade }, cidades, onChange }: PlaceFilterProps) {
  return (
    <>
      <FilterSelect
        label="Região"
        placeholder="Brasil"
        value={regiao}
        options={toOptions(REGIAO, REGIAO_LABEL)}
        onChange={(next) => onChange({ regiao: next, uf: uf && next && regiaoOf(uf) !== next ? undefined : uf, cidade: undefined })}
      />
      <div className="grid grid-cols-2 gap-3">
        <FilterSelect label="Estado" placeholder="Todos" value={uf} options={estadoOptions(regiao)} onChange={(next) => onChange({ regiao, uf: next, cidade: undefined })} />
        <FilterSelect
          label="Cidade"
          value={cidade}
          options={cidades.map((item) => ({ value: item, label: item }))}
          onChange={(next) => onChange({ regiao, uf, cidade: next })}
        />
      </div>
    </>
  );
}
