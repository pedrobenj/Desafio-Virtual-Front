/** Opções de "sem pagar há". A primeira é a mesma que a API usa em "Para fazer hoje". */
export const DIAS_SEM_PAGAR = [2, 5] as const;

export const UNPAID_OPTIONS = DIAS_SEM_PAGAR.map((dias) => ({ value: String(dias), label: `${dias} dias ou mais` }));
