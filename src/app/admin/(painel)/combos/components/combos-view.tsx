"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import { useState } from "react";
import { fetchCombosAction } from "@/app/actions/admin-vendas.actions";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { useAdminQuery } from "@/hooks/data/use-admin-query";
import { queryKeys } from "@/lib/utils/query-keys";
import type { Combo } from "@/types/venda.interface";
import { ComboCard } from "./combo-card";
import { ComboFormDialog } from "./combo-form-dialog";

export function CombosView() {
  const query = useAdminQuery(queryKeys.admin.combos, fetchCombosAction);
  const [form, setForm] = useState<{ combo: Combo | null } | null>(null);
  return (
    <>
      <div className="flex flex-col gap-2.5 md:flex-row">
        <Button onClick={() => setForm({ combo: null })}>
          <Plus aria-hidden="true" /> Novo combo
        </Button>
        <Button asChild variant="outline">
          <Link href="/admin/compras-de-combos">Ver compras</Link>
        </Button>
      </div>
      <QueryState
        query={query}
        skeleton={<SkeletonList count={3} itemClassName="h-56" />}
        isEmpty={(items) => items.length === 0}
        empty={<EmptyState title="Nenhum combo" description="Junte dois ou mais desafios por um preço menor." />}
      >
        {(items) => (
          <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence initial={false}>
              {items.map((combo) => (
                <ComboCard key={combo.id} combo={combo} onEdit={() => setForm({ combo })} />
              ))}
            </AnimatePresence>
          </ul>
        )}
      </QueryState>
      {form && <ComboFormDialog key={form.combo?.id ?? "novo"} combo={form.combo} onClose={() => setForm(null)} />}
    </>
  );
}
