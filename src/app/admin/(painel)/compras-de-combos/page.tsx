import type { Metadata } from "next";
import { ComprasComboView } from "./components/compras-combo-view";

export const metadata: Metadata = { title: "Compras de combos" };

export default function ComprasComboPage() {
  return <ComprasComboView />;
}
