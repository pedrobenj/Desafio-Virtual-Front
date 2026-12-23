import type { ComboPublico } from "@/types/combo-publico.interface";
import { DesafioChoice } from "./desafio-choice";

interface StepMetasProps {
  combo: ComboPublico;
}

export function StepMetas({ combo }: StepMetasProps) {
  return (
    <>
      <div>
        <h1 className="display text-[38px]">Quais são as suas metas?</h1>
        <p className="text-muted text-[17px]">Combo {combo.nome}. Escolha uma meta para cada desafio.</p>
      </div>
      {combo.desafios.map((desafio, index) => (
        <DesafioChoice key={desafio.id} desafio={desafio} index={index} />
      ))}
    </>
  );
}
