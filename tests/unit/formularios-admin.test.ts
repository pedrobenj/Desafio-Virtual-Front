import { describe, expect, it } from "vitest";
import { fillTemplate } from "@/lib/utils/message-template";
import { normalizeSite, patrocinadorFormSchema } from "@/lib/validations/forms/patrocinador.schema";
import { produtoFormSchema } from "@/lib/validations/forms/venda.schema";

describe("site do patrocinador", () => {
  it.each([
    ["www.marca.com.br", "https://www.marca.com.br"],
    ["http://marca.com.br", "https://marca.com.br"],
    ["https://marca.com.br/loja", "https://marca.com.br/loja"],
    ["  ", null],
  ])("%s", (text, expected) => expect(normalizeSite(text)).toBe(expected));

  it.each(["javascript:alert(1)", "marca", "duas palavras"])("recusa %s", (site) => {
    expect(patrocinadorFormSchema.safeParse({ nome: "Marca", nivel: "apoio", site, ativo: true }).success).toBe(false);
  });
});

describe("produto", () => {
  it("à venda precisa de estoque", () => {
    const base = { nome: "Boné", preco: "30,00", estoque: "0" };
    expect(produtoFormSchema.safeParse({ ...base, ativo: true }).success).toBe(false);
    expect(produtoFormSchema.safeParse({ ...base, ativo: false }).success).toBe(true);
  });
});

describe("mensagem", () => {
  it("preenche os marcadores conhecidos e mantém os outros", () => {
    const example = { nome: "Ana", falta: "3,5", desafio: "$& Teste" };
    expect(fillTemplate("{nome}, faltam {falta} km do {desafio}. {outro}", example)).toBe("Ana, faltam 3,5 km do $& Teste. {outro}");
  });
});
