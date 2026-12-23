import "server-only";
import { pendenciasSchema } from "@/lib/validations/contract/pendencia.schema";
import { adminRequest } from "../session/admin-session";

export const listPendencias = () => adminRequest({ path: "/admin/pendencias", schema: pendenciasSchema });
