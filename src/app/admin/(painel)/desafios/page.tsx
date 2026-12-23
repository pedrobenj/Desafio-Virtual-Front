import type { Metadata } from "next";
import { DesafiosView } from "./components/desafios-view";

export const metadata: Metadata = { title: "Desafios" };

export default function DesafiosPage() {
  return <DesafiosView />;
}
