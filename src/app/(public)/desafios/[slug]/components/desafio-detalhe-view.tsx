import Link from "next/link";
import { notFound } from "next/navigation";
import { ChallengeCover } from "@/components/brand/challenge-cover";
import { BackLink } from "@/components/layout/back-link";
import { MedalSpin } from "@/components/motion/medal-spin";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionTitle } from "@/components/ui/section-title";
import { DESAFIO_STATUS_LABEL } from "@/enums/desafio-status.enum";
import { FORMA_ENTREGA_LABEL } from "@/enums/forma-entrega.enum";
import { MODALIDADE_LABEL } from "@/enums/modalidade.enum";
import { formatKm, formatMoney, formatPeriod, lowerFirst, pluralize } from "@/lib/utils/format";
import { seatsLabel } from "@/lib/utils/seats";
import { desafioTone } from "@/lib/utils/status-tone";
import { getDesafio } from "@/server/api/endpoints/publico";
import { DesafioRules } from "./desafio-rules";

interface DesafioDetalheViewProps {
  params: Promise<{ slug: string }>;
}

export async function DesafioDetalheView({ params }: DesafioDetalheViewProps) {
  const desafio = await getDesafio((await params).slug);
  if (!desafio) notFound();
  return (
    <>
      <BackLink href="/">Desafios</BackLink>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <div className="flex flex-col gap-5">
          <div className="rounded-card h-44 overflow-hidden md:h-72">
            <ChallengeCover capa={desafio.capa} />
          </div>
          <div className="animate-rise flex flex-col gap-3">
            <Badge tone={desafioTone[desafio.status]} className="self-start">
              {DESAFIO_STATUS_LABEL[desafio.status]}
            </Badge>
            <h1 className="display text-[40px] text-balance md:text-6xl">{desafio.nome}</h1>
            <p className="text-muted text-[17px]">
              {formatPeriod(desafio.inicio, desafio.fim)}, {pluralize(desafio.diasTotais, "dia", "dias")}
            </p>
            <p className="text-[17px]">{desafio.descricao}</p>
          </div>
          <Card className="flex flex-col gap-3">
            <SectionTitle>Escolha sua meta</SectionTitle>
            <ul className="flex flex-wrap gap-2">
              {desafio.metasMetros.map((meta, index) => (
                <RevealOnScroll as="li" effect="pop" order={index} key={meta} className="bg-surface-muted rounded-full px-4 py-2 font-bold">
                  {formatKm(meta)}
                </RevealOnScroll>
              ))}
            </ul>
            <p className="text-muted">Modalidades: {desafio.modalidades.map((item) => MODALIDADE_LABEL[item].toLowerCase()).join(" e ")}.</p>
          </Card>
          <DesafioRules desafio={desafio} />
        </div>
        <Card className="bg-panel on-panel flex flex-col gap-4 lg:sticky lg:top-6">
          <div className="-mt-4 flex items-center gap-4">
            <MedalSpin ilustracao={desafio.capa.ilustracao} className="w-28 flex-none" />
            <div>
              <strong className="display text-[42px] leading-none">{formatMoney(desafio.precoCentavos)}</strong>
              <p className="text-lilac mt-1">{seatsLabel(desafio)}</p>
            </div>
          </div>
          <p className="text-lilac">
            Medalha com {desafio.formasEntrega.map((forma) => lowerFirst(FORMA_ENTREGA_LABEL[forma])).join(" ou ")}.
            {desafio.freteTipo === "incluso" && " Frete incluso."}
            {desafio.freteTipo === "a_parte" && " Frete cobrado à parte."}
          </p>
          {desafio.inscricoesAbertas ? (
            <Button asChild block>
              <Link href={`/desafios/${desafio.slug}/inscricao`}>Quero me inscrever</Link>
            </Button>
          ) : (
            <p className="bg-surface-muted rounded-control px-4 py-3 text-center font-semibold">{seatsLabel(desafio)}</p>
          )}
          {desafio.regras.rankingPublico && desafio.status !== "em_breve" && (
            <Button asChild block variant="outline" size="md">
              <Link href={`/desafios/${desafio.slug}/ranking`}>Ver ranking</Link>
            </Button>
          )}
        </Card>
      </div>
    </>
  );
}
