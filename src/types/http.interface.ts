/** Resposta única de toda server action. O front decide por `code`, nunca pelo texto. */
export interface HttpResponse<T = undefined> {
  status: number;
  data?: T;
  error?: string;
  code?: string;
  title?: string;
}

export interface Lista<T> {
  items: T[];
  nextCursor: string | null;
}
