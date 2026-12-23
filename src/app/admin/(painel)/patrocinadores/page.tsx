import type { Metadata } from "next";
import { PatrocinadoresView } from "./components/patrocinadores-view";

export const metadata: Metadata = { title: "Patrocinadores" };

export default function PatrocinadoresPage() {
  return <PatrocinadoresView />;
}
