import "server-only";

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly codigo: string,
    mensagem: string,
    readonly requestId?: string,
  ) {
    super(mensagem);
    this.name = "ApiError";
  }
}
