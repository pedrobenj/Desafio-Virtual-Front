"use client";

import { DesafioScope } from "@/components/admin/desafio-scope";
import { PremiacaoContent } from "./premiacao-content";

export function PremiacaoView() {
  return <DesafioScope>{(desafio) => <PremiacaoContent key={desafio.id} desafioId={desafio.id} />}</DesafioScope>;
}
