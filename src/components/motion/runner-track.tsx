"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect } from "react";
import { TRACK_PATH, TRACK_VIEWBOX, trackPointAt } from "@/lib/utils/track-path";
import type { MarcoPercentual } from "@/types/painel.interface";
import { TrackMilestone } from "./track-milestone";

const MILESTONES: MarcoPercentual[] = [25, 50, 75, 100];

interface RunnerTrackProps {
  /** 0 a 100 */
  percent: number;
}

export function RunnerTrack({ percent }: RunnerTrackProps) {
  const reduced = useReducedMotion();
  const progress = useMotionValue(0);
  const x = useTransform(progress, (value) => trackPointAt(value).x);
  const y = useTransform(progress, (value) => trackPointAt(value).y);
  const road = useTransform(progress, (value) => `${value} 200`);

  useEffect(() => {
    const controls = animate(progress, percent, { duration: reduced ? 0 : 1.2, ease: "easeOut" });
    return () => controls.stop();
  }, [percent, progress, reduced]);

  return (
    <svg
      viewBox={`0 0 ${TRACK_VIEWBOX.width} ${TRACK_VIEWBOX.height}`}
      className="block w-full"
      role="img"
      aria-label={`Pista do desafio: ${Math.floor(percent)}% percorrido`}
    >
      <g fill="none" strokeLinecap="round">
        <path d={TRACK_PATH} stroke="#171433" strokeWidth="26" />
        <motion.path d={TRACK_PATH} stroke="#FF6A1F" strokeWidth="18" pathLength={100} strokeDasharray={road} />
        <path d={TRACK_PATH} stroke="#fff" strokeOpacity=".5" strokeWidth="2" strokeDasharray="7 11" />
      </g>
      {MILESTONES.map((milestone) => (
        <TrackMilestone key={milestone} percent={milestone} reached={percent >= milestone} />
      ))}
      <motion.g style={{ x, y }}>
        <circle r="22" fill="#fff" className="animate-pulse-ring" />
        <circle r="22" fill="#fff" />
        <path
          transform="translate(-14 -14) scale(1.167)"
          d="M14.5 4.5a1.6 1.6 0 1 0 .01 0M7 10l4-2.5 3 2.5-2.5 4 3 2.5-1 4.5M11.5 14L9 17.5H5M14 10l2 2h3"
          fill="none"
          stroke="#171433"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>
    </svg>
  );
}
