"use client";

import { useQueryClient } from "@tanstack/react-query";
import { LogOut } from "lucide-react";
import { useTransition } from "react";
import { logoutAction } from "@/app/actions/administracao.actions";
import { Button } from "@/components/ui/button";

interface LogoutButtonProps {
  className?: string;
}

export function LogoutButton({ className }: LogoutButtonProps) {
  const client = useQueryClient();
  const [isPending, startTransition] = useTransition();
  const leave = () =>
    startTransition(async () => {
      client.clear();
      await logoutAction();
    });
  return (
    <Button block variant="outline" size="md" isLoading={isPending} onClick={leave} className={className}>
      <LogOut aria-hidden="true" /> Sair
    </Button>
  );
}
