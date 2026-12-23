export const PAPEL = ["dono", "operador"] as const;
export type Papel = (typeof PAPEL)[number];
export const PAPEL_LABEL: Record<Papel, string> = { dono: "Dono", operador: "Operador" };
