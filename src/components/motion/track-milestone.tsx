import { trackPointAt } from "@/lib/utils/track-path";
import type { MarcoPercentual } from "@/types/painel.interface";

interface TrackMilestoneProps {
  percent: MarcoPercentual;
  reached: boolean;
}

export function TrackMilestone({ percent, reached }: TrackMilestoneProps) {
  const { x, y } = trackPointAt(percent);
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="17.5" fill={reached ? "#FFC02E" : "#3D3778"} stroke="#2A2170" strokeWidth="3" />
      <text textAnchor="middle" dy="4.5" fontSize="13" fontWeight="700" fill={reached ? "#171433" : "#fff"}>
        {percent}
      </text>
    </g>
  );
}
