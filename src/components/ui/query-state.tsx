"use client";

import type { ReactNode } from "react";
import { ServerError } from "./server-error";

interface QueryStateProps<T> {
  query: {
    data: T | undefined;
    error: Error | null;
    isFetching: boolean;
    refetch: () => unknown;
  };
  skeleton: ReactNode;
  empty?: ReactNode;
  isEmpty?: (data: T) => boolean;
  children: (data: T) => ReactNode;
}

/** Os quatro estados de toda busca: carregando, erro, vazio e sucesso. */
export function QueryState<T>({ query, skeleton, empty, isEmpty, children }: QueryStateProps<T>) {
  if (query.data === undefined) {
    if (!query.error) return skeleton;
    return (
      <ServerError message={query.error.message} onRetry={() => void query.refetch()} isRetrying={query.isFetching} />
    );
  }
  if (empty && isEmpty?.(query.data)) return empty;
  return children(query.data);
}
