import { describe, expect, it } from "vitest";
import { formatInstant, formatKm, formatMoney, formatPeriod, formatPhone, lowerFirst, pluralize } from "@/lib/utils/format";
import { maskCep, maskDecimal, maskPhone } from "@/lib/utils/mask";
import { parseKmToMeters, parseMoneyToCents, phoneToE164 } from "@/lib/utils/parse";
import { seatsLabel, seatsPercent } from "@/lib/utils/seats";
import { trackPointAt } from "@/lib/utils/track-path";

describe("distância", () => {
  it.each([
    ["12,5", 12_500],
    ["12.5", 12_500],
    ["0,01", 10],
    [" 21 ", 21_000],
    ["", null],
    ["0", null],
    ["-3", null],
    ["abc", null],
  ])("lê %j como %j metros", (text, meters) => expect(parseKmToMeters(text)).toBe(meters));

  it("mostra km com vírgula", () => {
    expect(formatKm(12_500)).toBe("12,5 km");
    expect(formatKm(4_025_000)).toBe("4.025 km");
  });
});

describe("dinheiro", () => {
  it.each([
    ["49,90", 4_990],
    ["1.234,56", 123_456],
    ["R$ 49", 4_900],
    ["0", null],
    ["", null],
    ["10,999", null],
  ])("lê %j como %j centavos", (text, cents) => expect(parseMoneyToCents(text)).toBe(cents));

  it("não perde centavo por arredondamento", () => expect(parseMoneyToCents("1,15")).toBe(115));
  it("mostra em reais", () => expect(formatMoney(4_999).replace(/\s/g, " ")).toBe("R$ 49,99"));
});

describe("datas", () => {
  it("resume o período", () => {
    expect(formatPeriod("2026-12-01", "2026-12-31")).toBe("1 a 31 de dezembro");
    expect(formatPeriod("2026-11-28", "2026-12-05")).toBe("28 de novembro a 5 de dezembro");
  });
  it("usa o fuso de Fortaleza", () => expect(formatInstant("2026-12-23T01:30:00.000Z")).toMatch(/22\/12.*22:30/));
});

describe("campos", () => {
  it("formata telefone digitado, colado com 55 e incompleto", () => {
    expect(maskPhone("85955500142")).toBe("(85) 95550-0142");
    expect(maskPhone("+55 85 95550-0142")).toBe("(85) 95550-0142");
    expect(maskPhone("85")).toBe("85");
  });
  it("envia e mostra telefone em E.164", () => {
    expect(phoneToE164("(85) 95550-0142")).toBe("+5585955500142");
    expect(formatPhone("+5585955500142")).toBe("(85) 95550-0142");
  });
  it("limita CEP e decimais", () => {
    expect(maskCep("617000009")).toBe("61700-000");
    expect(maskDecimal("12,3456")).toBe("12,34");
    expect(maskDecimal("1a2.5")).toBe("12,5");
  });
  it("escolhe singular e plural", () => {
    expect(pluralize(1, "vaga", "vagas")).toBe("1 vaga");
    expect(pluralize(0, "vaga", "vagas")).toBe("0 vagas");
  });
});

it("mantém nome próprio no meio da frase", () => expect(lowerFirst("Envio pelos Correios")).toBe("envio pelos Correios"));

describe("vagas", () => {
  const seats = { vagasTotais: 80, vagasRestantes: 20, inscricoesAbertas: true };
  it("informa cada situação", () => {
    expect(seatsLabel(seats)).toBe("20 vagas restantes");
    expect(seatsLabel({ ...seats, vagasRestantes: 0 })).toBe("Vagas esgotadas");
    expect(seatsLabel({ ...seats, inscricoesAbertas: false })).toBe("Inscrições fechadas");
    expect(seatsLabel({ ...seats, vagasTotais: null, vagasRestantes: null })).toBe("Vagas ilimitadas");
    expect(seatsPercent(seats)).toBe(75);
  });
});

it("a pista começa e termina nas pontas do traçado", () => {
  expect(trackPointAt(0).x).toBeCloseTo(24, 0);
  expect(trackPointAt(100).x).toBeCloseTo(326, 0);
});
