"use client";

import { ServerError } from "@/components/ui/server-error";
import { PageShell } from "@/components/layout/page-shell";

interface ErrorPageProps {
  reset: () => void;
}

export default function PublicError({ reset }: ErrorPageProps) {
  return (
    <PageShell>
      <ServerError onRetry={reset} />
    </PageShell>
  );
}
