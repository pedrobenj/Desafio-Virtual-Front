"use client";

import { DesafioScope } from "@/components/admin/desafio-scope";
import { ParticipantRunList } from "./participant-run-list";

export function RegistrarKmView() {
  return <DesafioScope>{(desafio) => <ParticipantRunList key={desafio.id} desafioId={desafio.id} />}</DesafioScope>;
}
