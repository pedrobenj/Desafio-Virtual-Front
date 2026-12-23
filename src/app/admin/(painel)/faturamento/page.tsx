import type { Metadata } from "next";
import { FaturamentoView } from "./components/faturamento-view";

export const metadata: Metadata = { title: "Faturamento" };

export default function FaturamentoPage() {
  return <FaturamentoView />;
}
