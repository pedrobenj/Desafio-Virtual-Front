"use server";

import { respondAsAdmin } from "@/server/action";
import { listPendencias } from "@/server/api/endpoints/admin-pendencias";

export async function fetchPendenciasAction() {
  return respondAsAdmin(async () => (await listPendencias()).items);
}
