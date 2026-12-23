import type { Metadata } from "next";
import { ConferenciaView } from "./components/conferencia-view";

export const metadata: Metadata = { title: "Conferir cadastros" };

export default function ConferenciaPage() {
  return <ConferenciaView />;
}
