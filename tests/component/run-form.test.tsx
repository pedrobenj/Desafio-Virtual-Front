import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { RunFormDialog } from "@/app/(public)/painel/[codigo]/components/run-form-dialog";
import type { PainelDetalhe } from "@/types/painel.interface";

vi.mock("next/navigation", () => ({ usePathname: () => "/painel/CV-EXEMPLO" }));

const regras: PainelDetalhe["lancamento"] = {
  permitido: true,
  motivoBloqueio: null,
  dataMinima: "2026-12-01",
  dataMaxima: "2026-12-22",
  fotoObrigatoria: false,
  maximoPorRegistroMetros: 60_000,
  podeCorrigir: true,
};
const setup = (extra: Partial<typeof regras> = {}) => {
  const onSubmit = vi.fn();
  render(<RunFormDialog open onOpenChange={vi.fn()} registro={null} regras={{ ...regras, ...extra }} isSaving={false} onSubmit={onSubmit} />);
  return { onSubmit, user: userEvent.setup() };
};

it("envia metros inteiros e a data padrão vinda da API", async () => {
  const { onSubmit, user } = setup();
  await user.type(screen.getByLabelText("Quilômetros"), "12,5");
  await user.click(screen.getByRole("button", { name: "Salvar" }));
  expect(onSubmit).toHaveBeenCalledWith({ registro: { data: "2026-12-22", distanciaMetros: 12_500, observacao: null }, foto: null });
});

it("avisa junto do campo e não envia", async () => {
  const { onSubmit, user } = setup();
  await user.click(screen.getByRole("button", { name: "Salvar" }));
  expect(await screen.findByText("Informe quantos quilômetros foram feitos.")).toBeInTheDocument();
  await user.type(screen.getByLabelText("Quilômetros"), "61");
  expect(await screen.findByText("O máximo por lançamento é 60 km.")).toBeInTheDocument();
  expect(onSubmit).not.toHaveBeenCalled();
});

it("pede a foto quando o desafio exige", async () => {
  const { onSubmit, user } = setup({ fotoObrigatoria: true });
  await user.click(screen.getByRole("button", { name: "10 km" }));
  await user.click(screen.getByRole("button", { name: "Salvar" }));
  expect(await screen.findByText("Este desafio pede uma foto do treino.")).toBeInTheDocument();
  expect(onSubmit).not.toHaveBeenCalled();
});
