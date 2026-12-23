import type { Metadata } from "next";
import { InscricoesView } from "./components/inscricoes-view";

export const metadata: Metadata = { title: "Inscrições" };

export default function InscricoesPage() {
  return <InscricoesView />;
}
