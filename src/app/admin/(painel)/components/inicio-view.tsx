"use client";

import { useState } from "react";
import { Segmented } from "@/components/ui/segmented";
import { DashboardView } from "./dashboard-view";
import { HojeView } from "./hoje-view";

const TABS = [
  { value: "hoje", label: "Para fazer hoje" },
  { value: "desafio", label: "Desafio" },
] as const;

export function InicioView() {
  const [tab, setTab] = useState<(typeof TABS)[number]["value"]>("hoje");
  return (
    <>
      <Segmented label="Início" options={TABS} value={tab} onChange={setTab} />
      {tab === "hoje" ? <HojeView /> : <DashboardView />}
    </>
  );
}
