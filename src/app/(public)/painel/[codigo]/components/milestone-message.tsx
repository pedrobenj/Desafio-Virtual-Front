import { progressMessage } from "@/lib/utils/milestone-message";

interface MilestoneMessageProps {
  percentual: number;
}

export function MilestoneMessage({ percentual }: MilestoneMessageProps) {
  const { title, text } = progressMessage(percentual);
  return (
    <section className="bg-cta text-brand-dark rounded-card px-[18px] py-4">
      <strong className="display block text-[28px] leading-none">{title}</strong>
      <p className="mt-1 font-medium">{text}</p>
    </section>
  );
}
