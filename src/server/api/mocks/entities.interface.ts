import type { CompraComboStatus } from "@/enums/compra-combo-status.enum";
import type { EntregaStatus } from "@/enums/entrega-status.enum";
import type { FormaEntrega } from "@/enums/forma-entrega.enum";
import type { FormaPagamento } from "@/enums/forma-pagamento.enum";
import type { FreteTipo } from "@/enums/frete-tipo.enum";
import type { IlustracaoDesafio, IlustracaoProduto } from "@/enums/ilustracao.enum";
import type { InscricaoStatus } from "@/enums/inscricao-status.enum";
import type { Modalidade } from "@/enums/modalidade.enum";
import type { NotificacaoAutomatica } from "@/enums/notificacao-automatica.enum";
import type { PedidoStatus } from "@/enums/pedido-status.enum";
import type { ConfigurarDesafioRequest } from "@/types/desafio.interface";
import type { Cobranca } from "@/types/inscricao.interface";
import type { MarcoPercentual } from "@/types/painel.interface";
import type { PatrocinadorAdmin } from "@/types/patrocinador.interface";
import type { Sorteio } from "@/types/resultado.interface";
import type { Notificacao } from "@/types/comunicacao.interface";

export interface MockDesafio {
  id: string;
  slug: string;
  nome: string;
  descricao: string;
  ilustracao: IlustracaoDesafio;
  inicio: string;
  fim: string;
  vagasTotais: number | null;
  inscricoesAbertas: boolean;
  publicado: boolean;
  grupoWhatsapp: string | null;
  modalidades: Modalidade[];
  metasMetros: number[];
  precoCentavos: number;
  freteTipo: FreteTipo;
  formasEntrega: FormaEntrega[];
  regras: ConfigurarDesafioRequest["regras"];
  medalha: { produzidas: number; precoCentavos: number; vendaAvulsa: boolean };
}

export interface MockParticipante {
  id: string;
  nome: string;
  whatsapp: string;
  cep: string | null;
  cidade: string;
  codigoIbge: string | null;
}

export interface MockInscricao {
  id: string;
  codigo: string;
  participanteId: string;
  desafioId: string;
  metaMetros: number;
  modalidade: Modalidade;
  status: InscricaoStatus;
  data: string;
  valorCentavos: number;
  formaPagamento: FormaPagamento | null;
  formaEntrega: FormaEntrega;
  entregaStatus: EntregaStatus;
  compraComboId: string | null;
  cobranca: Cobranca | null;
}

export interface MockRegistro {
  id: string;
  inscricaoId: string;
  data: string;
  distanciaMetros: number;
  observacao: string | null;
  temFoto: boolean;
  criadoEm: string;
  excluido: boolean;
  autor: string | null;
  motivo: string | null;
}

export interface MockMarco {
  inscricaoId: string;
  percentual: MarcoPercentual;
  atingidoEm: string;
}

export interface MockCombo {
  id: string;
  nome: string;
  desafioIds: string[];
  precoCentavos: number;
  ativo: boolean;
}

export interface MockCompraCombo {
  id: string;
  codigo: string;
  participanteId: string;
  comboId: string;
  comboNome: string;
  desafioIds: string[];
  valorCentavos: number;
  data: string;
  formaPagamento: FormaPagamento;
  status: CompraComboStatus;
  /** Meta, modalidade e entrega por desafio. Compra antiga pode não ter. */
  escolhas: Record<string, Pick<MockInscricao, "metaMetros" | "modalidade" | "formaEntrega">>;
  cobranca: Cobranca | null;
}

export interface MockProduto {
  id: string;
  nome: string;
  ilustracao: IlustracaoProduto;
  precoCentavos: number;
  estoque: number;
  ativo: boolean;
}

export interface MockPedido {
  id: string;
  codigo: string;
  participanteNome: string;
  cidade: string;
  data: string;
  itens: { produtoId: string; nome: string; quantidade: number }[];
  totalCentavos: number;
  formaPagamento: FormaPagamento;
  status: PedidoStatus;
  cobranca: Cobranca | null;
}

export interface MockPremiacao {
  premios: string[];
  entregues: boolean[];
  publicadaEm: string | null;
}

export type MockPatrocinador = PatrocinadorAdmin;

export interface MockStore {
  patrocinadores: MockPatrocinador[];
  desafios: MockDesafio[];
  participantes: MockParticipante[];
  inscricoes: MockInscricao[];
  registros: MockRegistro[];
  marcos: MockMarco[];
  combos: MockCombo[];
  comprasCombo: MockCompraCombo[];
  produtos: MockProduto[];
  pedidos: MockPedido[];
  premiacoes: Record<string, MockPremiacao>;
  sorteios: Record<string, Sorteio[]>;
  notificacoes: Notificacao[];
  automaticas: Record<NotificacaoAutomatica, boolean>;
  conferenciasResolvidas: string[];
  conferidas: number;
  idempotencia: Record<string, { status: number; body: unknown }>;
  sequencia: number;
}
