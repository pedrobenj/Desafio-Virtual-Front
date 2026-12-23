"use client";

import { Button } from "@/components/ui/button";

interface DemoAccessProps {
  onFill: () => void;
}

/** Só com o mock ligado. As credenciais são fictícias. */
export function DemoAccess({ onFill }: DemoAccessProps) {
  return (
    <div className="bg-surface rounded-control flex items-center justify-between gap-3 py-2.5 pr-2.5 pl-4">
      <p className="min-w-0 text-[15px]">
        <strong className="block">Acesso de exemplo</strong>
        <span className="text-muted break-words">admin@exemplo.com, desafio123</span>
      </p>
      <Button variant="soft" size="sm" className="flex-none" onClick={onFill}>
        Preencher
      </Button>
    </div>
  );
}
