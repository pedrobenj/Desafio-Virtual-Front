import { render, screen, within } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { Sponsors } from "@/app/(public)/components/sponsors";
import { patrocinadorSchema } from "@/lib/validations/contract/patrocinador.schema";
import type { Patrocinador } from "@/types/patrocinador.interface";

const listPatrocinadores = vi.hoisted(() => vi.fn());
vi.mock("@/server/api/endpoints/publico", () => ({ listPatrocinadores }));

const sponsor = (data: Partial<Patrocinador>): Patrocinador => ({
  id: "pat_1",
  nome: "Marca Exemplo",
  nivel: "principal",
  logoUrl: null,
  siteUrl: null,
  ...data,
});
const renderSponsors = async (items: Patrocinador[]) => {
  listPatrocinadores.mockResolvedValue({ items, nextCursor: null });
  return render(await Sponsors());
};

beforeEach(() => {
  listPatrocinadores.mockReset();
});

it("separa patrocínio de apoio", async () => {
  await renderSponsors([sponsor({}), sponsor({ id: "pat_2", nome: "Apoio Exemplo", nivel: "apoio" })]);
  expect(screen.getByRole("region", { name: "Quem corre com a gente" })).toBeInTheDocument();
  const [main, support] = screen.getAllByRole("list");
  expect(within(main!).getByText("Marca Exemplo")).toBeInTheDocument();
  expect(within(support!).getByText("Apoio Exemplo")).toBeInTheDocument();
});

it("não mostra o título de um nível vazio", async () => {
  await renderSponsors([sponsor({})]);
  expect(screen.queryByText("Apoio")).not.toBeInTheDocument();
});

it("com site, abre em outra aba e marca o link como patrocinado", async () => {
  await renderSponsors([sponsor({ siteUrl: "https://example.com/" })]);
  const link = screen.getByRole("link", { name: /Marca Exemplo/ });
  expect(link).toHaveAttribute("target", "_blank");
  expect(link).toHaveAttribute("rel", "sponsored noopener noreferrer");
});

it("sem site, não vira link", async () => {
  await renderSponsors([sponsor({})]);
  expect(screen.queryByRole("link")).not.toBeInTheDocument();
});

it("usa o nome como texto alternativo do logo", async () => {
  await renderSponsors([sponsor({ logoUrl: "https://example.com/logo.png" })]);
  expect(screen.getByRole("img", { name: "Marca Exemplo" })).toBeInTheDocument();
});

it("some quando não há patrocinador ou a busca falha", async () => {
  const { container } = await renderSponsors([]);
  expect(container).toBeEmptyDOMElement();
  listPatrocinadores.mockRejectedValue(new Error("fora do ar"));
  expect(await Sponsors()).toBeNull();
});

it.each(["http://example.com/", "javascript:alert(1)"])("o contrato recusa o endereço %s", (siteUrl) => {
  expect(patrocinadorSchema.safeParse(sponsor({ siteUrl })).success).toBe(false);
});
