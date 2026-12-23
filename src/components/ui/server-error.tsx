"use client";

import { CircleAlert } from "lucide-react";
import { Button } from "./button";
import { Card } from "./card";

interface ServerErrorProps {
  message?: string;
  onRetry: () => void;
  isRetrying?: boolean;
}

export function ServerError({ message, onRetry, isRetrying }: ServerErrorProps) {
  return (
    <Card role="alert" className="flex flex-col items-center gap-3 py-8 text-center">
      <CircleAlert className="text-danger size-9" aria-hidden="true" />
      <p className="text-lg font-semibold">{message ?? "Não conseguimos carregar."}</p>
      <Button variant="outline" size="md" onClick={onRetry} isLoading={isRetrying}>
        Tentar de novo
      </Button>
    </Card>
  );
}
