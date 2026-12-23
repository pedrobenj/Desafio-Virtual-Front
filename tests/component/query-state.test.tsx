import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { QueryState } from "@/components/ui/query-state";

const renderState = (query: Partial<{ data: string[]; error: Error }>, refetch = vi.fn()) =>
  render(
    <QueryState
      query={{ data: undefined, error: null, isFetching: false, refetch, ...query }}
      skeleton={<p>carregando</p>}
      isEmpty={(items) => items.length === 0}
      empty={<p>vazio</p>}
    >
      {(items) => <p>{items.join()}</p>}
    </QueryState>,
  );

it("carregando", () => {
  renderState({});
  expect(screen.getByText("carregando")).toBeInTheDocument();
});
it("erro, com tentar de novo", async () => {
  const refetch = vi.fn();
  renderState({ error: new Error("Sem conexão.") }, refetch);
  expect(screen.getByRole("alert")).toHaveTextContent("Sem conexão.");
  await userEvent.click(screen.getByRole("button", { name: "Tentar de novo" }));
  expect(refetch).toHaveBeenCalledOnce();
});
it("vazio", () => {
  renderState({ data: [] });
  expect(screen.getByText("vazio")).toBeInTheDocument();
});
it("sucesso continua na tela se a atualização falhar", () => {
  renderState({ data: ["km"], error: new Error("falhou") });
  expect(screen.getByText("km")).toBeInTheDocument();
});
