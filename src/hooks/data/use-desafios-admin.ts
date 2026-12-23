"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchDesafiosAction } from "@/app/actions/admin-cadastros.actions";
import { queryKeys } from "@/lib/utils/query-keys";
import { unwrap } from "@/lib/utils/unwrap";

export function useDesafiosAdmin() {
  return useQuery({ queryKey: queryKeys.admin.desafios, queryFn: () => unwrap(fetchDesafiosAction()) });
}
