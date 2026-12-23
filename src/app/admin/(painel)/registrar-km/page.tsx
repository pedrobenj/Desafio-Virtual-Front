import type { Metadata } from "next";
import { RegistrarKmView } from "./components/registrar-km-view";

export const metadata: Metadata = { title: "Registrar km" };

export default function RegistrarKmPage() {
  return <RegistrarKmView />;
}
