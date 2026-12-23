import "server-only";
import { arquivoSchema, semConteudoSchema } from "@/lib/validations/contract/common.schema";
import { patrocinadorAdminSchema, patrocinadoresAdminSchema } from "@/lib/validations/contract/patrocinador.schema";
import type { MoverPatrocinadorRequest, SalvarPatrocinadorRequest } from "@/types/patrocinador.interface";
import { adminRequest } from "../session/admin-session";

const path = "/admin/patrocinadores";
const segment = encodeURIComponent;

export const listPatrocinadoresAdmin = () => adminRequest({ path, schema: patrocinadoresAdminSchema });
export const createPatrocinador = (body: SalvarPatrocinadorRequest) =>
  adminRequest({ method: "POST", path, body, schema: patrocinadorAdminSchema });
export const updatePatrocinador = (id: string, body: SalvarPatrocinadorRequest) =>
  adminRequest({ method: "PUT", path: `${path}/${segment(id)}`, body, schema: patrocinadorAdminSchema });
export const movePatrocinador = (id: string, body: MoverPatrocinadorRequest) =>
  adminRequest({ method: "POST", path: `${path}/${segment(id)}/posicao`, body, schema: patrocinadoresAdminSchema });
export const deletePatrocinador = (id: string) =>
  adminRequest({ method: "DELETE", path: `${path}/${segment(id)}`, schema: semConteudoSchema });
export const uploadLogo = (body: FormData) =>
  adminRequest({ method: "POST", path: "/admin/logos", body, schema: arquivoSchema });
