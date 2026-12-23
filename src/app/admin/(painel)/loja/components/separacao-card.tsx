import { Card } from "@/components/ui/card";
import { SectionTitle } from "@/components/ui/section-title";
import { formatNumber } from "@/lib/utils/format";
import type { PedidosAdmin } from "@/types/loja.interface";

interface SeparacaoCardProps {
  itens: PedidosAdmin["resumo"]["separacao"];
}

/** O que pegar no estoque para os pedidos pagos que ainda não foram separados. */
export function SeparacaoCard({ itens }: SeparacaoCardProps) {
  return (
    <Card className="flex flex-col gap-2">
      <SectionTitle>Para separar</SectionTitle>
      <p className="text-muted">Pedidos pagos que ainda não foram separados, no lugar, período e produto escolhidos.</p>
      {itens.length ? (
        <ul className="divide-track divide-y">
          {itens.map((item) => (
            <li key={item.produtoId} className="flex items-center justify-between gap-3 py-2.5">
              <span className="min-w-0">{item.nome}</span>
              <strong className="display flex-none text-2xl tabular-nums">{formatNumber(item.quantidade)}</strong>
            </li>
          ))}
        </ul>
      ) : (
        <p className="font-semibold">Nada para separar aqui.</p>
      )}
    </Card>
  );
}
