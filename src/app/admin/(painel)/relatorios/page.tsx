import type { Metadata } from "next";
import { RelatoriosView } from "./components/relatorios-view";

export const metadata: Metadata = { title: "Relatórios" };

export default function RelatoriosPage() {
  return <RelatoriosView />;
}
