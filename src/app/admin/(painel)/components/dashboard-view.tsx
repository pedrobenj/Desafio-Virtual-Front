"use client";

import { DesafioScope } from "@/components/admin/desafio-scope";
import { DashboardContent } from "./dashboard-content";

export function DashboardView() {
  return <DesafioScope>{(desafio) => <DashboardContent desafioId={desafio.id} />}</DesafioScope>;
}
