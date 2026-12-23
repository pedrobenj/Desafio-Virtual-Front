import Link from "next/link";
import { connection } from "next/server";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { listVitrine } from "@/server/api/endpoints/publico";
import { LojaView } from "./loja-view";

export async function LojaLoader() {
  await connection();
  const { items } = await listVitrine();
  if (!items.length) {
    return (
      <EmptyState
        title="Loja em preparação"
        description="Nada à venda agora."
        action={
          <Button asChild>
            <Link href="/">Ver desafios</Link>
          </Button>
        }
      />
    );
  }
  return <LojaView produtos={items} />;
}
