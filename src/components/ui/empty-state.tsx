import type { ReactNode } from "react";
import { Card } from "./card";

interface EmptyStateProps {
  title: string;
  description?: string;
  /** Próximo passo: botão ou link. */
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <Card className="flex flex-col items-center gap-2 px-6 py-9 text-center">
      <p className="display text-2xl">{title}</p>
      {description && <p className="text-muted max-w-sm">{description}</p>}
      {action && <div className="mt-3">{action}</div>}
    </Card>
  );
}
