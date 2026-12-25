/** Endereços com código de inscrição ou compra: quem tem o código vê a situação do pagamento. */
const CODE_PATHS = /^\/(inscricao|painel|combos\/compras)\/[^/]+/;

/** Endereço que pode sair para a medição da Vercel, ou `null` para não medir a página. */
export function analyticsUrl(url: string): string | null {
  const { origin, pathname } = new URL(url);
  if (/^\/admin(\/|$)/.test(pathname)) return null;
  // Sem parâmetros nem âncora: podem trazer dado de retorno de outro site.
  return origin + pathname.replace(CODE_PATHS, "/$1/codigo");
}
