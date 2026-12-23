"use client";

import { ServerError } from "@/components/ui/server-error";

interface ErrorPageProps {
  reset: () => void;
}

export default function AdminError({ reset }: ErrorPageProps) {
  return <ServerError onRetry={reset} />;
}
