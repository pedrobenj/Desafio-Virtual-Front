"use client";

import { changeInscricaoStatusAction } from "@/app/actions/admin-cadastros.actions";
import { INSCRICAO_STATUS_LABEL, type InscricaoStatus } from "@/enums/inscricao-status.enum";
import { useStatusChange } from "./use-status-change";

export function useInscricaoStatus() {
  return useStatusChange<InscricaoStatus>(
    changeInscricaoStatusAction,
    (status) => `Inscrição: ${INSCRICAO_STATUS_LABEL[status].toLowerCase()}.`,
  );
}
