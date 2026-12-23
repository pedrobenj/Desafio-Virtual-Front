import "server-only";
import type { InscricaoStatus } from "@/enums/inscricao-status.enum";
import type { MarcoPercentual } from "@/types/painel.interface";
import { addDays, daysBetween, minDay, MOCK_TODAY } from "./clock";
import type {
  MockDesafio,
  MockInscricao,
  MockParticipante,
  MockRegistro,
  MockStore,
} from "./entities.interface";
import { cityLabel, findCep, findMunicipio, MOCK_CEPS, NATIONAL_CEPS } from "./municipios";

/** Pessoas, telefones e valores são fictícios. Nunca use dados de `referencias/` aqui. */
export const DEMO_WHATSAPP = "+5585955500142";
export const DEMO_CODIGO = "123456";

const FIRST = ["Marina", "Rafael", "Joana", "Caio", "Lia", "Bruno", "Teresa", "Davi", "Olívia", "Igor", "Nara", "Vitor", "Elisa", "Heitor", "Clara", "Mateus", "Sofia", "Renan", "Alice", "Tomás"];
const LAST = ["Exemplo", "Modelo", "Amostra", "Teste", "Fictício"];
const METAS = [25, 50, 50, 50, 75, 100, 100, 150, 50, 200, 100, 300];
const TODAS_AS_METAS = [25, 50, 75, 100, 150, 200, 300].map((km) => km * 1000);
const DESAFIO_POR_INDICE = [0, 0, 0, 1, 1, 0, 2, 1, 0, 3];
const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

/** Gerador determinístico: a semente é sempre igual. Sorteio de verdade usa `crypto`. */
function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (Math.imul(state, 1103515245) + 12345) & 0x7fffffff;
    return state / 0x80000000;
  };
}

function buildDesafio(
  data: Pick<MockDesafio, "id" | "slug" | "nome" | "descricao" | "ilustracao" | "inicio" | "fim" | "vagasTotais"> &
    Partial<MockDesafio>,
): MockDesafio {
  return {
    inscricoesAbertas: true,
    publicado: true,
    grupoWhatsapp: "https://chat.whatsapp.com/exemplo",
    modalidades: ["corrida_caminhada", "bicicleta"],
    metasMetros: TODAS_AS_METAS,
    precoCentavos: 4999,
    freteTipo: "a_definir",
    formasEntrega: ["correios", "retirada"],
    regras: {
      fotoObrigatoria: false,
      maximoPorRegistroMetros: null,
      diasRetroativos: null,
      correcaoPeloParticipante: true,
      rankingPublico: true,
    },
    medalha: { produzidas: 0, precoCentavos: 2990, vendaAvulsa: false },
    ...data,
  };
}

function buildDesafios(): MockDesafio[] {
  return [
    buildDesafio({
      id: "des_noite",
      slug: "cidade-noturna",
      nome: "Desafio Cidade Noturna",
      descricao: "Feche o ano somando km no seu ritmo, de dia ou de noite, onde você estiver.",
      ilustracao: "noite",
      inicio: "2026-12-01",
      fim: "2026-12-31",
      vagasTotais: 80,
      medalha: { produzidas: 60, precoCentavos: 2990, vendaAvulsa: false },
    }),
    buildDesafio({
      id: "des_cores",
      slug: "cores-de-janeiro",
      nome: "Desafio Cores de Janeiro",
      descricao: "Comece o ano em movimento. Cada treino pinta um pedaço da sua medalha.",
      ilustracao: "cores",
      inicio: "2027-01-01",
      fim: "2027-01-31",
      vagasTotais: 80,
      medalha: { produzidas: 30, precoCentavos: 2990, vendaAvulsa: false },
    }),
    buildDesafio({
      id: "des_floresta",
      slug: "trilha-verde",
      nome: "Desafio Trilha Verde",
      descricao: "Um mês para respirar fundo e somar km. Vale parque, praia, rua ou esteira.",
      ilustracao: "floresta",
      inicio: "2027-02-01",
      fim: "2027-02-28",
      vagasTotais: 40,
      regras: {
        fotoObrigatoria: true,
        maximoPorRegistroMetros: 60_000,
        diasRetroativos: 7,
        correcaoPeloParticipante: true,
        rankingPublico: false,
      },
    }),
    buildDesafio({
      id: "des_serra",
      slug: "subida-da-serra",
      nome: "Desafio Subida da Serra",
      descricao: "Edição encerrada.",
      ilustracao: "serra",
      inicio: "2026-10-01",
      fim: "2026-11-10",
      vagasTotais: 12,
      inscricoesAbertas: false,
      medalha: { produzidas: 20, precoCentavos: 2490, vendaAvulsa: true },
    }),
  ];
}

function spreadKm(
  inscricao: MockInscricao,
  desafio: MockDesafio,
  totalMeters: number,
  random: () => number,
): MockRegistro[] {
  const lastDay = minDay(desafio.fim, MOCK_TODAY);
  const days = daysBetween(desafio.inicio, lastDay) + 1;
  const count = Math.min(days, Math.max(1, Math.round(totalMeters / 8000)));
  const weights = Array.from({ length: count }, () => 0.6 + random());
  const weightSum = weights.reduce((sum, weight) => sum + weight, 0);
  let assigned = 0;
  return weights.map((weight, index) => {
    const isLast = index === count - 1;
    const meters = isLast
      ? totalMeters - assigned
      : Math.round((totalMeters * weight) / weightSum / 100) * 100;
    assigned += meters;
    const data = addDays(desafio.inicio, Math.floor(((index + random() * 0.9) * days) / count));
    return {
      id: `reg_${inscricao.id}_${index}`,
      inscricaoId: inscricao.id,
      data,
      distanciaMetros: meters,
      observacao: null,
      temFoto: false,
      criadoEm: `${data}T${String(9 + (index % 12)).padStart(2, "0")}:00:00.000Z`,
      excluido: false,
      autor: null,
      motivo: null,
    };
  });
}

export function createSeed(): MockStore {
  const random = createRandom(7);
  const code = () => Array.from({ length: 8 }, () => ALPHABET[Math.floor(random() * 32)]).join("");
  const desafios = buildDesafios();
  const participantes: MockParticipante[] = [];
  const inscricoes: MockInscricao[] = [];
  const registros: MockRegistro[] = [];

  const addInscricao = (
    data: Pick<MockInscricao, "participanteId" | "desafioId" | "metaMetros" | "status" | "data"> &
      Partial<MockInscricao>,
  ) => {
    const inscricao: MockInscricao = {
      id: `ins_${inscricoes.length + 1}`,
      codigo: `CV-${code()}`,
      modalidade: "corrida_caminhada",
      valorCentavos: data.status === "cortesia" ? 0 : 4999,
      formaPagamento: data.status === "cortesia" ? null : inscricoes.length % 3 ? "pix" : "cartao",
      formaEntrega: "correios",
      entregaStatus: "pendente",
      compraComboId: null,
      cobranca: null,
      ...data,
    };
    inscricoes.push(inscricao);
    return inscricao;
  };

  const demo: MockParticipante = {
    id: "par_demo",
    nome: "Marina Exemplo",
    whatsapp: DEMO_WHATSAPP,
    cep: "60160000",
    cidade: "Fortaleza, CE",
    codigoIbge: "2304400",
  };
  participantes.push(demo);
  const current = addInscricao({ participanteId: demo.id, desafioId: "des_noite", metaMetros: 150_000, status: "pago", data: "2026-11-30" });
  const past = addInscricao({ participanteId: demo.id, desafioId: "des_serra", metaMetros: 50_000, status: "pago", data: "2026-09-20", entregaStatus: "enviada" });
  const demoRuns: [day: number, meters: number][] = [[1, 10_000], [3, 9_300], [5, 15_000], [7, 10_000], [9, 10_500], [11, 14_000], [13, 6_000], [15, 9_000], [17, 8_200]];
  demoRuns.forEach(([day, distanciaMetros], index) => {
    const data = `2026-12-${String(day).padStart(2, "0")}`;
    registros.push({ id: `reg_demo_${index}`, inscricaoId: current.id, data, distanciaMetros, observacao: null, temFoto: false, criadoEm: `${data}T10:00:00.000Z`, excluido: false, autor: null, motivo: null });
  });
  registros.push(...spreadKm(past, desafios[3]!, 52_400, random));

  for (let index = 0; index < 95; index++) {
    // Os 15 últimos repetem pessoas que já participaram, para haver quem "voltou".
    const returning = index >= 80 ? participantes[index - 74] : undefined;
    let participante = returning;
    if (!participante) {
      const cep = MOCK_CEPS[Math.floor(random() * random() * MOCK_CEPS.length)]!;
      const endereco = findCep(cep)!;
      participante = {
        id: `par_${index + 1}`,
        nome: `${FIRST[(index + 1) % 20]} ${LAST[Math.floor((index + 1) / 20) % 5]}`,
        whatsapp: `+55859555${String(1201 + index).padStart(5, "0")}`,
        cep,
        cidade: `${endereco.cidade}, ${endereco.uf}`,
        codigoIbge: endereco.codigoIbge,
      };
      participantes.push(participante);
    }
    const desafio = desafios[DESAFIO_POR_INDICE[index % 10]!]!;
    if (returning && inscricoes.some((item) => item.participanteId === returning.id && item.desafioId === desafio.id)) continue;
    const sample = random();
    const status: InscricaoStatus = sample < 0.8 ? "pago" : sample < 0.92 ? "aguardando_pagamento" : "cortesia";
    const metaMetros = METAS[Math.floor(random() * METAS.length)]! * 1000;
    const finished = desafio.id === "des_serra";
    const ongoing = desafio.id === "des_noite";
    const day = finished
      ? `2026-09-${String(28 - (index % 20)).padStart(2, "0")}`
      : ongoing
        ? `2026-11-${String(30 - Math.floor(index / 5)).padStart(2, "0")}`
        : `2026-12-${String(21 - Math.floor(index / 8)).padStart(2, "0")}`;
    const inscricao = addInscricao({
      participanteId: participante.id,
      desafioId: desafio.id,
      metaMetros,
      status,
      data: day,
      modalidade: random() < 0.15 ? "bicicleta" : "corrida_caminhada",
      formaEntrega: participante.cidade === "Fortaleza, CE" && index % 2 ? "retirada" : "correios",
    });
    if (status === "aguardando_pagamento" || (!ongoing && !finished)) continue;
    const ratio = finished ? (random() < 0.8 ? 1 + random() * 0.1 : 0.7) : Math.min(1.1, random() * 1.25);
    const total = Math.round((metaMetros * ratio) / 100) * 100;
    if (total < 1000) continue;
    registros.push(...spreadKm(inscricao, desafio, total, random));
    if (finished && ratio >= 1) {
      inscricao.entregaStatus = (["separada", "enviada", "entregue"] as const)[Math.floor(random() * 3)]!;
    }
  }

  // Cadastros com problema, para a tela de conferência ter o que mostrar.
  Object.assign(participantes[9]!, { cep: "61700000", cidade: "Aquiraz, BA", codigoIbge: null });
  Object.assign(participantes[18]!, { cep: "60160000", cidade: "Fortalesa", codigoIbge: null });
  Object.assign(participantes[4]!, { nome: "Lia" });
  Object.assign(participantes[14]!, { cep: null });
  Object.assign(participantes[7]!, { nome: participantes[2]!.nome });

  // Vinte pessoas espalhadas pelo país.
  participantes.slice(60, 80).forEach((participante, index) => {
    const [cep, codigoIbge] = NATIONAL_CEPS[index % NATIONAL_CEPS.length]!;
    Object.assign(participante, { cep, codigoIbge, cidade: cityLabel(findMunicipio(codigoIbge)!) });
  });

  const marcos = inscricoes.flatMap((inscricao) => {
    const runs = registros.filter((registro) => registro.inscricaoId === inscricao.id).sort((a, b) => a.criadoEm.localeCompare(b.criadoEm));
    return ([25, 50, 75, 100] as MarcoPercentual[]).flatMap((percentual) => {
      let total = 0;
      const hit = runs.find((run) => (total += run.distanciaMetros) >= (inscricao.metaMetros * percentual) / 100);
      return hit ? [{ inscricaoId: inscricao.id, percentual, atingidoEm: hit.criadoEm }] : [];
    });
  });

  const buyer = (index: number) => participantes[index]!;
  const combos = [
    { id: "com_1", nome: "Dupla de estreia", desafioIds: ["des_cores", "des_floresta"], precoCentavos: 8990, ativo: true },
    { id: "com_2", nome: "Temporada completa", desafioIds: ["des_noite", "des_cores", "des_floresta"], precoCentavos: 12_990, ativo: true },
  ];
  const purchases: [number, 0 | 1, MockStore["comprasCombo"][number]["status"], string][] = [
    [25, 1, "aguardando_pagamento", "2026-12-22"],
    [41, 0, "aguardando_pagamento", "2026-12-21"],
    [11, 0, "pago", "2026-12-20"],
    [30, 0, "pago", "2026-12-18"],
    [22, 0, "pago", "2026-12-15"],
    [51, 0, "cancelado", "2026-12-12"],
  ];
  const comprasCombo = purchases.map(([person, combo, status, data], index) => ({
    id: `cmp_${6 - index}`,
    codigo: `CB-${code()}`,
    participanteId: buyer(person).id,
    comboId: combos[combo]!.id,
    comboNome: combos[combo]!.nome,
    desafioIds: combos[combo]!.desafioIds,
    valorCentavos: combos[combo]!.precoCentavos,
    data,
    formaPagamento: index % 2 ? ("pix" as const) : ("cartao" as const),
    status,
    escolhas: {},
    cobranca: null,
  }));
  for (const compra of comprasCombo.filter((item) => item.status === "pago")) {
    for (const desafioId of compra.desafioIds) {
      if (inscricoes.some((item) => item.participanteId === compra.participanteId && item.desafioId === desafioId)) continue;
      addInscricao({ participanteId: compra.participanteId, desafioId, metaMetros: 100_000, status: "pago", data: compra.data, valorCentavos: 0, compraComboId: compra.id, formaPagamento: compra.formaPagamento });
    }
  }

  const produtos: MockStore["produtos"] = [
    { id: "pro_1", nome: "Camiseta Correr e Viver", ilustracao: "camisa", precoCentavos: 5990, estoque: 24, ativo: true },
    { id: "pro_2", nome: "Squeeze 600 ml", ilustracao: "garrafa", precoCentavos: 3490, estoque: 4, ativo: true },
    { id: "pro_3", nome: "Viseira de corrida", ilustracao: "viseira", precoCentavos: 3990, estoque: 0, ativo: false },
  ];
  const orders: [number, number, number, MockStore["pedidos"][number]["status"], string][] = [
    [24, 0, 1, "aguardando", "2026-12-22"],
    [31, 1, 2, "pago", "2026-12-20"],
    [40, 0, 1, "pago", "2026-12-19"],
    [45, 1, 1, "separado", "2026-12-16"],
    [52, 0, 2, "enviado", "2026-11-28"],
    [60, 2, 1, "entregue", "2026-10-22"],
    [61, 0, 1, "entregue", "2026-10-09"],
    [62, 0, 2, "pago", "2026-12-21"],
    [63, 1, 1, "pago", "2026-12-21"],
    [64, 1, 3, "pago", "2026-12-18"],
    [65, 0, 1, "separado", "2026-12-17"],
    [66, 0, 1, "pago", "2026-12-17"],
    [67, 1, 2, "aguardando", "2026-12-22"],
    [68, 0, 3, "pago", "2026-12-15"],
    [69, 1, 1, "enviado", "2026-12-10"],
    [70, 0, 1, "pago", "2026-12-14"],
    [71, 1, 2, "enviado", "2026-12-08"],
    [68, 1, 1, "entregue", "2026-11-20"],
    [72, 0, 1, "cancelado", "2026-12-05"],
    [28, 0, 2, "pago", "2026-12-19"],
    [33, 1, 1, "separado", "2026-12-13"],
    [36, 0, 1, "enviado", "2026-12-03"],
  ];
  const pedidos = orders.map(([person, product, quantidade, status, data], index) => ({
    id: `ped_${orders.length - index}`,
    codigo: `PD-${code()}`,
    participanteNome: buyer(person).nome,
    cidade: buyer(person).cidade,
    data,
    itens: [{ produtoId: produtos[product]!.id, nome: produtos[product]!.nome, quantidade }],
    totalCentavos: produtos[product]!.precoCentavos * quantidade,
    formaPagamento: index % 3 ? ("pix" as const) : ("cartao" as const),
    status,
    cobranca: null,
  }));
  pedidos.sort((a, b) => b.data.localeCompare(a.data));

  return {
    desafios,
    participantes,
    inscricoes,
    registros,
    marcos,
    combos,
    comprasCombo,
    produtos,
    pedidos,
    // Marcas fictícias. As reais dependem do cliente e da autorização de cada uma.
    patrocinadores: [
      { id: "pat_1", nome: "Academia Exemplo", nivel: "principal", logoUrl: null, siteUrl: "https://example.com/", ativo: true },
      { id: "pat_2", nome: "Farmácia Modelo", nivel: "principal", logoUrl: null, siteUrl: "https://example.com/", ativo: true },
      { id: "pat_3", nome: "Padaria Amostra", nivel: "apoio", logoUrl: null, siteUrl: "https://example.com/", ativo: true },
      { id: "pat_4", nome: "Ótica Exemplo", nivel: "apoio", logoUrl: null, siteUrl: null, ativo: true },
      { id: "pat_5", nome: "Rádio Modelo", nivel: "apoio", logoUrl: null, siteUrl: "https://example.com/", ativo: true },
      { id: "pat_6", nome: "Bike Amostra", nivel: "apoio", logoUrl: null, siteUrl: null, ativo: true },
    ],
    premiacoes: {},
    sorteios: {},
    notificacoes: [
      { id: "not_2", publico: "falta_pagar", mensagem: "Sua vaga está guardada. Finalize o pagamento para entrar.", destinatarios: 9, enviadaEm: "2026-12-10T13:00:00.000Z", modo: "simulado" },
      { id: "not_1", publico: "todos", mensagem: "O Desafio Cidade Noturna começou! Bora somar os primeiros km.", destinatarios: 39, enviadaEm: "2026-12-01T11:00:00.000Z", modo: "simulado" },
    ],
    automaticas: { pagamento_confirmado: true, marcos: true, faltam_3_dias: true, sem_registro_7_dias: false, medalha_enviada: true },
    conferenciasResolvidas: [],
    conferidas: 0,
    idempotencia: {},
    sequencia: 1000,
  };
}

