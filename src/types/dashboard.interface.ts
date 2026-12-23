import type { z } from "zod";
import type { dashboardSchema } from "@/lib/validations/contract/dashboard.schema";

export type Dashboard = z.infer<typeof dashboardSchema>;
