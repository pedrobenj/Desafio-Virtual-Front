import { EmptyState } from "@/components/ui/empty-state";
import { listDesafios } from "@/server/api/endpoints/publico";
import { DesafioCard } from "./desafio-card";

export async function DesafiosAbertos() {
  const { items } = await listDesafios();
  if (!items.length) {
    return (
      <EmptyState title="Novo desafio a caminho" description="Nenhum desafio aberto agora. Volte em alguns dias para garantir sua vaga." />
    );
  }
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((desafio, index) => (
        <DesafioCard key={desafio.id} order={index} desafio={desafio} />
      ))}
    </ul>
  );
}
