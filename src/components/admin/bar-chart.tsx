"use client";

import { useState } from "react";
import { BarColumn } from "./bar-column";

export interface BarDatum {
  key: string;
  /** Rótulo curto do eixo. */
  tick: string;
  /** Rótulo completo, para o detalhe e o leitor de tela. */
  label: string;
  value: number;
}

interface BarChartProps {
  title: string;
  data: BarDatum[];
  format: (value: number) => string;
  /** Sem controle externo, a última barra com valor começa escolhida. */
  selectedKey?: string | null;
  onSelect?: (key: string) => void;
}

const MAX_TICKS = 6;
/** As barras crescem da esquerda para a direita neste tempo, sejam quantas forem. */
const SWEEP_SECONDS = 0.35;

export function BarChart({ title, data, format, selectedKey, onSelect }: BarChartProps) {
  const [ownKey, setOwnKey] = useState<string | null>(null);
  const [hoverKey, setHoverKey] = useState<string | null>(null);
  const fallback = data.findLast((item) => item.value > 0)?.key ?? data.at(-1)?.key;
  const activeKey = hoverKey ?? selectedKey ?? ownKey ?? fallback;
  const active = data.find((item) => item.key === activeKey);
  const max = Math.max(...data.map((item) => item.value), 1);
  const every = Math.ceil(data.length / MAX_TICKS);
  return (
    <div className="flex flex-col gap-3">
      <p aria-live="polite" className="text-muted min-h-6">
        {active && (
          <>
            {active.label}: <strong className="text-ink">{format(active.value)}</strong>
          </>
        )}
      </p>
      <div role="group" aria-label={title} className="border-line flex h-40 items-end border-b" onMouseLeave={() => setHoverKey(null)}>
        {data.map((item, index) => (
          <BarColumn
            key={item.key}
            delay={(index / data.length) * SWEEP_SECONDS}
            percent={(item.value / max) * 100}
            label={`${item.label}: ${format(item.value)}`}
            isActive={item.key === activeKey}
            onHover={() => setHoverKey(item.key)}
            onSelect={() => {
              setOwnKey(item.key);
              onSelect?.(item.key);
            }}
          />
        ))}
      </div>
      <div aria-hidden="true" className="text-muted -mt-2 flex text-[13px]">
        {data.map((item, index) => (
          <span key={item.key} className="relative h-5 flex-1">
            {index % every === 0 && <span className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap">{item.tick}</span>}
          </span>
        ))}
      </div>
    </div>
  );
}
