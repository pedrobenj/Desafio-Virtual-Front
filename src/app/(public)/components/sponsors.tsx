import { NIVEL_PATROCINIO } from "@/enums/nivel-patrocinio.enum";
import { SectionTitle } from "@/components/ui/section-title";
import { listPatrocinadores } from "@/server/api/endpoints/publico";
import { SponsorGroup } from "./sponsor-group";

/** Complemento da página: se a busca falhar ou vier vazia, a seção não aparece e o resto segue. */
async function load() {
  try {
    return (await listPatrocinadores()).items;
  } catch {
    return [];
  }
}

export async function Sponsors() {
  const patrocinadores = await load();
  if (!patrocinadores.length) return null;
  return (
    <section aria-labelledby="patrocinadores" className="bg-night-deep">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-9 sm:px-6 md:py-14">
        <div>
          <SectionTitle id="patrocinadores" className="text-[28px] md:text-4xl">
            Quem corre com a gente
          </SectionTitle>
          <p className="text-muted mt-1.5 text-[17px]">Marcas que apoiam cada km dos nossos desafios.</p>
        </div>
        {NIVEL_PATROCINIO.map((nivel) => (
          <SponsorGroup key={nivel} nivel={nivel} patrocinadores={patrocinadores.filter((item) => item.nivel === nivel)} />
        ))}
      </div>
    </section>
  );
}
