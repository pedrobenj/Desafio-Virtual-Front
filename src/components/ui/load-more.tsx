"use client";

import { Button } from "./button";

interface LoadMoreProps {
  hasMore: boolean;
  isLoading: boolean;
  onLoad: () => void;
}

export function LoadMore({ hasMore, isLoading, onLoad }: LoadMoreProps) {
  if (!hasMore) return null;
  return (
    <Button block variant="outline" size="md" isLoading={isLoading} onClick={onLoad}>
      {isLoading ? "Carregando..." : "Mostrar mais"}
    </Button>
  );
}
