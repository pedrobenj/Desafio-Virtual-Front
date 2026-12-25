import { describe, expect, it } from "vitest";
import { analyticsUrl } from "@/lib/utils/analytics-url";

const SITE = "https://exemplo.test";

describe("endereço enviado para a medição", () => {
  it.each([
    ["/inscricao/abc123", "/inscricao/codigo"],
    ["/painel/abc123", "/painel/codigo"],
    ["/combos/compras/abc123", "/combos/compras/codigo"],
  ])("esconde o código de %s", (path, expected) => {
    expect(analyticsUrl(SITE + path)).toBe(SITE + expected);
  });

  it.each(["/", "/painel", "/desafios/cidade-noturna/inscricao", "/combos/com_1/inscricao"])("mantém %s", (path) => {
    expect(analyticsUrl(SITE + path)).toBe(SITE + path);
  });

  it("tira parâmetros e âncora", () => {
    expect(analyticsUrl(`${SITE}/loja?code=abc#topo`)).toBe(`${SITE}/loja`);
  });

  it("não mede o admin", () => {
    expect(analyticsUrl(`${SITE}/admin`)).toBeNull();
    expect(analyticsUrl(`${SITE}/admin/desafios/1`)).toBeNull();
  });
});
