"use client";

import { Check, ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface StatusLabelProps {
  label: string;
}

/** Ao mudar, o texto dá um pulo e o ✓ aparece por um instante no lugar da seta. */
export function StatusLabel({ label }: StatusLabelProps) {
  const [shown, setShown] = useState({ label, changes: 0 });
  if (shown.label !== label) setShown({ label, changes: shown.changes + 1 });
  const { changes } = shown;
  return (
    <>
      <motion.span key={`texto-${changes}`} initial={changes ? { scale: 0.85 } : false} animate={{ scale: changes ? [0.85, 1.08, 1] : 1 }} transition={{ duration: 0.3 }} className="origin-left truncate">
        {label}
      </motion.span>
      <span key={`icone-${changes}`} aria-hidden="true" className="relative size-[18px] flex-none">
        <motion.span initial={changes ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.2 }} className="absolute inset-0">
          <ChevronDown className="size-full" />
        </motion.span>
        {changes > 0 && (
          <motion.span initial={{ opacity: 1, scale: 0.4 }} animate={{ opacity: [1, 1, 0], scale: [0.4, 1.2, 1] }} transition={{ duration: 1.3, times: [0, 0.25, 1] }} className="absolute inset-0">
            <Check className="size-full" strokeWidth={3} />
          </motion.span>
        )}
      </span>
    </>
  );
}
