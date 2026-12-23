"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { ActionError } from "@/lib/utils/unwrap";
import type { ExportacaoRequest } from "@/types/exportacao.interface";

function fileNameFrom(header: string | null): string {
  return /filename="?([^";]+)"?/.exec(header ?? "")?.[1] ?? "exportacao";
}

/** O arquivo é gerado na API; aqui só se baixa o resultado. */
export function useExport(onDone?: () => void) {
  return useMutation({
    mutationFn: async (input: ExportacaoRequest) => {
      const response = await fetch("/admin/exportacoes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null;
        const code = response.status === 401 ? "SESSAO_EXPIRADA" : "EXPORTACAO_FALHOU";
        throw new ActionError(response.status, code, body?.error ?? "O arquivo não foi gerado.");
      }
      return { blob: await response.blob(), name: fileNameFrom(response.headers.get("Content-Disposition")) };
    },
    onSuccess: ({ blob, name }) => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast.success("Arquivo pronto.");
      onDone?.();
    },
    onError: (error) => toast.error(error.message),
  });
}
