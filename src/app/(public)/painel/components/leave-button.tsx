"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { leavePainelAction } from "@/app/actions/painel.actions";
import { Button } from "@/components/ui/button";
import { useActionMutation } from "@/hooks/data/use-action-mutation";

export function LeaveButton() {
  const router = useRouter();
  const client = useQueryClient();
  const leave = useActionMutation(() => leavePainelAction(), {
    onSuccess: () => {
      client.clear();
      router.push("/consulta");
    },
  });
  return (
    <Button variant="ghost" size="md" isLoading={leave.isPending} onClick={() => leave.mutate(undefined)}>
      Consultar outro número
    </Button>
  );
}
