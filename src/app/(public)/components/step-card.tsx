import type { ComponentType } from "react";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { cn } from "@/lib/utils/cn";

interface StepCardProps {
  icon: ComponentType<{ className?: string }>;
  title: string;
  text: string;
  tone: string;
  order: number;
}

export function StepCard({ icon: Icon, title, text, tone, order }: StepCardProps) {
  return (
    <RevealOnScroll as="li" order={order * 2} className="bg-surface rounded-card flex items-center gap-4 p-[18px] sm:flex-col sm:items-start">
      <RevealOnScroll as="span" effect="pop" order={order * 2 + 1} className={cn("text-brand-dark grid size-14 flex-none place-items-center rounded-full", tone)}>
        <Icon className="size-7" aria-hidden="true" />
      </RevealOnScroll>
      <span>
        <strong className="display block text-2xl">
          {order + 1}. {title}
        </strong>
        <span className="text-muted">{text}</span>
      </span>
    </RevealOnScroll>
  );
}
