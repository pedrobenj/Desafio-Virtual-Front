import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { withSuspense } from "@/lib/utils/with-suspense";

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
});

it("segura o resultado por 3 segundos", async () => {
  const done = vi.fn();
  void withSuspense(Promise.resolve({ status: 201, data: "ganhador" }), 3000).then(done);
  await vi.advanceTimersByTimeAsync(2999);
  expect(done).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(1);
  expect(done).toHaveBeenCalledWith({ status: 201, data: "ganhador" });
});

it("mostra o erro sem esperar", async () => {
  const done = vi.fn();
  void withSuspense(Promise.resolve({ status: 422, error: "Sem inscrições." }), 3000).then(done);
  await vi.advanceTimersByTimeAsync(0);
  expect(done).toHaveBeenCalled();
});
