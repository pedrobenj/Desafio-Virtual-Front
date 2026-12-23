import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useBulkSelection, type BulkItem } from "@/hooks/use-bulk-selection";

describe("seleção", () => {
  type Status = "pago" | "separado";
  const item = (id: string, status: Status, isEligible = true): BulkItem<Status> => ({ id, status, isEligible });
  const items = [item("a", "pago"), item("b", "separado"), item("c", "pago"), item("d", "pago", false)];
  const setup = () => renderHook(({ list, scope }) => useBulkSelection(list, scope), { initialProps: { list: items, scope: "x" } });

  it("o primeiro marcado define a etapa", () => {
    const { result } = setup();
    act(() => result.current.toggle(items[1]!));
    expect(result.current.isDisabled(items[0]!)).toBe(true);
    act(() => result.current.toggle(items[1]!));
    expect(result.current.isDisabled(items[0]!)).toBe(false);
  });

  it("marcar todos pega só os da mesma etapa que podem mudar", () => {
    const { result } = setup();
    act(() => result.current.toggleAll());
    expect(result.current.selected).toEqual(["a", "c"]);
    act(() => result.current.toggleAll());
    expect(result.current.selected).toEqual([]);
  });

  it("trocar o filtro ou mudar a etapa desmarca", () => {
    const { result, rerender } = setup();
    act(() => result.current.toggleAll());
    rerender({ list: [item("a", "separado"), items[2]!], scope: "x" });
    expect(result.current.selected).toEqual(["c"]);
    rerender({ list: items, scope: "y" });
    expect(result.current.selected).toEqual([]);
  });
});
