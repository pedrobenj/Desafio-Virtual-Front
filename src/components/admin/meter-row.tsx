import { ProgressBar } from "@/components/motion/progress-bar";

interface MeterRowProps {
  label: string;
  detail?: string;
  value: string;
  /** 0 a 100, em relação ao maior item. */
  percent: number;
}

export function MeterRow({ label, detail, value, percent }: MeterRowProps) {
  return (
    <li className="flex flex-col gap-1.5">
      <span className="flex justify-between gap-3">
        <span className="min-w-0">
          {label}
          {detail && <span className="text-muted block text-[15px]">{detail}</span>}
        </span>
        <strong className="flex-none tabular-nums">{value}</strong>
      </span>
      <ProgressBar value={percent} barClassName="bg-chart" />
    </li>
  );
}
