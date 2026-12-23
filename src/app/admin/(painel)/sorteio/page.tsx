import type { Metadata } from "next";
import { SorteioView } from "./components/sorteio-view";

export const metadata: Metadata = { title: "Sorteio" };

export default function SorteioPage() {
  return <SorteioView />;
}
