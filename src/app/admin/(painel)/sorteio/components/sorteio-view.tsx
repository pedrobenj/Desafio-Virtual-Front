"use client";

import { DesafioScope } from "@/components/admin/desafio-scope";
import { SorteioContent } from "./sorteio-content";

export function SorteioView() {
  return <DesafioScope>{(desafio) => <SorteioContent key={desafio.id} desafioId={desafio.id} />}</DesafioScope>;
}
