"use client";

import { DesafioScope } from "@/components/admin/desafio-scope";
import { RankingAdminContent } from "./ranking-admin-content";

export function RankingAdminView() {
  return <DesafioScope>{(desafio) => <RankingAdminContent key={desafio.id} desafioId={desafio.id} />}</DesafioScope>;
}
