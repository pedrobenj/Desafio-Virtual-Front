# Contrato da API

Vale para o backend, o front e o mock. **Mudou aqui, muda nos três no mesmo PR.**

- Os formatos exatos (campos, tipos, limites) estão em `frontend/src/lib/validations/contract/*.schema.ts`. O front recusa respostas fora deles, do mock ou da API real.
- O teste `frontend/tests/contract/` compara as tabelas abaixo com as rotas do mock e valida as respostas.
- Situação: **proposta [P]**, escrita junto com o front em 22/12/2026. O backend ainda não existe.

## Convenções

| Assunto | Regra |
|---|---|
| Prefixo | `/api/v1` |
| Dinheiro, distância, dia, instante | centavos, metros, `YYYY-MM-DD`, ISO 8601 em UTC |
| Telefone, CEP | E.164 (`+55…`), 8 dígitos |
| Sucesso | O recurso direto, sem `{ data }` |
| Lista | `{ "items": [], "nextCursor": null }`, no máximo 100 itens. Algumas trazem também `resumo` |
| Erro | `{ "error": { "codigo", "mensagem", "detalhes", "requestId" } }` |
| Sem conteúdo | `204`, corpo vazio |

### Cabeçalhos enviados pelo front

| Cabeçalho | Uso |
|---|---|
| `X-BFF-Secret` | Em todo pedido. Sem ele, a API ignora os dois seguintes |
| `X-Forwarded-For` | IP de quem acessa, para os limites |
| `X-Forwarded-Host` | Domínio acessado, que define o organizador nas rotas públicas |
| `Authorization: Bearer` | Sessão do participante ou do admin |
| `Idempotency-Key` | Criação de inscrição, compra de combo, pedido, registro de km (participante e admin), sorteio e notificação. O front já envia em todos |

### Acesso

| Valor | Quem passa |
|---|---|
| `publico` | Qualquer pessoa |
| `leitura` | Quem informou o WhatsApp em `/consultas` |
| `escrita` | Quem confirmou o código enviado por WhatsApp. Sem ele: `403 CODIGO_NECESSARIO` |
| `admin` | Sessão do admin, com papel conferido na API |

## Público

| Método | Rota | Acesso | O que faz |
|---|---|---|---|
| `GET` | `/organizador` | `publico` | Nome e assinatura da marca |
| `GET` | `/patrocinadores` | `publico` | Patrocinadores ativos, já na ordem de exibição. `nivel` é `principal` ou `apoio`; sem `logoUrl`, o site mostra o nome |
| `GET` | `/desafios` | `publico` | Desafios publicados que não terminaram |
| `GET` | `/desafios/:slug` | `publico` | Detalhe, metas, regras e entrega |
| `GET` | `/desafios/:slug/ranking` | `publico` | Por `metaMetros` e `modalidade`. `404 RANKING_FECHADO` se não for público |
| `GET` | `/ceps/:cep` | `publico` | Endereço com código do IBGE. `404 CEP_NAO_ENCONTRADO` |
| `GET` | `/municipios` | `publico` | Lista por `uf`, para correção manual |
| `POST` | `/inscricoes` | `publico` | Cria a inscrição e a cobrança. `409` se o WhatsApp já está no desafio |
| `GET` | `/inscricoes/:codigo` | `publico` | Situação do pagamento, sem telefone nem endereço |
| `GET` | `/combos` | `publico` | Combos à venda: ativos e com todos os desafios publicados e abertos |
| `POST` | `/combos/:id/compras` | `publico` | Cria a compra e a cobrança. `itens` traz meta, modalidade e entrega de cada desafio. `409` se o WhatsApp já está em um deles; `422 COMBO_INCOMPLETO` ou `COMBO_INDISPONIVEL` |
| `GET` | `/compras-combos/:codigo` | `publico` | Situação da compra, sem telefone nem endereço |
| `GET` | `/loja/produtos` | `publico` | Produtos ativos e medalhas em venda avulsa |
| `POST` | `/loja/pedidos` | `publico` | Cria o pedido e a cobrança. `422 ESTOQUE_INSUFICIENTE` |
| `GET` | `/loja/pedidos/:codigo` | `publico` | Situação do pedido |

- `codigo` é aleatório: aparece em URL e não pode ser adivinhado por sequência.
- Inscrição com WhatsApp já cadastrado não altera o cadastro existente.
- Compra de combo que espera pagamento guarda uma vaga em cada desafio. Paga, cria todas as inscrições com as opções escolhidas.
- Em `cobranca`, Pix traz `pix.copiaECola` e `pix.expiraEm`; cartão traz `urlCheckout`, do ambiente do provedor.
- O pagamento só muda pelo webhook, que não passa pelo front.

## Participante

| Método | Rota | Acesso | O que faz |
|---|---|---|---|
| `POST` | `/consultas` | `publico` | Abre sessão de leitura. Responde igual para número inexistente |
| `POST` | `/consultas/codigos` | `leitura` | Envia o código por WhatsApp |
| `POST` | `/consultas/codigos/validacao` | `leitura` | Troca o código por sessão de escrita. `422 CODIGO_INVALIDO` |
| `GET` | `/painel` | `leitura` | Inscrições da pessoa. Número inexistente: `participante: null` e lista vazia |
| `GET` | `/painel/inscricoes/:codigo` | `leitura` | Progresso, marcos, posição, histórico e regras de lançamento |
| `POST` | `/painel/fotos` | `escrita` | Envia a foto (multipart, campo `arquivo`, até 5 MB) e devolve o `id` |
| `POST` | `/painel/inscricoes/:codigo/registros` | `escrita` | Registra km |
| `PATCH` | `/painel/registros/:id` | `escrita` | Corrige um registro |
| `DELETE` | `/painel/registros/:id` | `escrita` | Exclui, com possibilidade de restaurar |
| `POST` | `/painel/registros/:id/restauracao` | `escrita` | Desfaz a exclusão |

- As quatro rotas de registro devolvem o painel já recalculado e `marcosNovos`. A comemoração na tela depende só de `marcosNovos`.
- `lancamento` diz ao front o que é permitido: datas mínima e máxima, foto, limite e motivo de bloqueio.
- **[P]** Depois do fim do desafio, só o admin lança km.

## Sessão do admin

| Método | Rota | Acesso | O que faz |
|---|---|---|---|
| `POST` | `/administracao/sessoes` | `publico` | Entra com e-mail e senha |
| `POST` | `/administracao/sessoes/renovacao` | `publico` | Troca o refresh token, com rotação |
| `POST` | `/administracao/sessoes/google/inicio` | `publico` | Devolve a URL de autorização do Google |
| `POST` | `/administracao/sessoes/google` | `publico` | Troca o código do Google por sessão |
| `DELETE` | `/administracao/sessoes/atual` | `admin` | Sai |
| `GET` | `/administracao/eu` | `admin` | Quem está na sessão e o papel |

## Admin: desafios e inscrições

| Método | Rota | Acesso | O que faz |
|---|---|---|---|
| `GET` | `/admin/pendencias` | `admin` | Quantidade de cada pendência do dia, em todos os desafios. Regras abaixo |
| `GET` | `/admin/desafios` | `admin` | Todos, com inscritos e configuração |
| `POST` | `/admin/desafios` | `admin` | Cria |
| `POST` | `/admin/capas` | `admin` | Envia a capa (multipart, campo `arquivo`) |
| `PATCH` | `/admin/desafios/:id` | `admin` | Edita |
| `DELETE` | `/admin/desafios/:id` | `admin` | Exclui. `409` se houver inscrição |
| `PUT` | `/admin/desafios/:id/configuracao` | `admin` | Metas, preço, frete, entrega e regras de km |
| `GET` | `/admin/desafios/:id/dashboard` | `admin` | Totais, km por dia e pessoas por meta |
| `GET` | `/admin/inscricoes` | `admin` | Filtros: `busca`, `status`, `desafioId`, `metaMetros`, `de`, `ate`, `ativas`, `semPagarDias`, `cursor`, `limite` |
| `PATCH` | `/admin/inscricoes/:id` | `admin` | Nome, meta ou desafio. `422 INSCRICAO_COM_KM` ao trocar de desafio |
| `PATCH` | `/admin/inscricoes/:id/status` | `admin` | Muda se o status ainda for `statusEsperado`. Senão, `409` |
| `DELETE` | `/admin/inscricoes/:id` | `admin` | Exclui a inscrição e os km |
| `POST` | `/admin/inscricoes/:id/registros` | `admin` | Lança km. `motivo` obrigatório; o autor vem da sessão |
| `DELETE` | `/admin/registros/:id` | `admin` | Desfaz um lançamento |

Regras de `/admin/pendencias`: vêm sempre os oito tipos, nesta ordem, mesmo com `quantidade` 0. Cada número é igual ao total da lista com o filtro indicado.

| `tipo` | O que conta |
|---|---|
| `inscricoes_sem_pagar` | Inscrições com `semPagarDias=2`. `valorCentavos` soma o que falta receber |
| `combos_sem_pagar` | Compras de combos com `semPagarDias=2`. Também traz `valorCentavos` |
| `pedidos_sem_pagar` | Pedidos da loja com `semPagarDias=2`. Também traz `valorCentavos` |
| `pedidos_para_separar` | Pedidos com `status=pago` |
| `medalhas_para_enviar` | Entregas com `situacao=concluido` e `status=pendente` |
| `cadastros_para_conferir` | Itens de `/admin/conferencias` |
| `medalhas_acabando` | Medalhas com `estoqueBaixo`: faltam medalhas, ou o desafio não terminou e restam livres até 10% das produzidas |
| `produtos_acabando` | Produtos com `estoqueBaixo`: à venda, com 5 unidades ou menos |

`semPagarDias` traz só o que aguarda pagamento há pelo menos esse número de dias. Inscrição de desafio finalizado fica de fora, assim como combo com algum desafio finalizado.

## Admin: participantes

| Método | Rota | Acesso | O que faz |
|---|---|---|---|
| `GET` | `/admin/participantes` | `admin` | Filtros: `busca`, `segmento`, `cursor` |
| `GET` | `/admin/participantes/:id` | `admin` | Ficha e inscrições |
| `PATCH` | `/admin/participantes/:id` | `admin` | Corrige o cadastro. `409` se o WhatsApp for de outra pessoa |
| `GET` | `/admin/conferencias` | `admin` | Cadastros com problema, calculados pela API |
| `POST` | `/admin/conferencias/:id/resolucao` | `admin` | `aceitar_sugestao` ou `esta_certo`. Devolve a lista atualizada |

## Admin: resultados

| Método | Rota | Acesso | O que faz |
|---|---|---|---|
| `GET` | `/admin/desafios/:id/ranking` | `admin` | Como o público, com nome completo |
| `GET` | `/admin/desafios/:id/premiacao` | `admin` | Três primeiros por meta e modalidade, e medalhas |
| `PATCH` | `/admin/desafios/:id/premiacao/:posicao` | `admin` | Prêmio e entrega |
| `POST` | `/admin/desafios/:id/premiacao/publicacao` | `admin` | Publica. Só com o desafio finalizado |
| `GET` | `/admin/desafios/:id/sorteios` | `admin` | Histórico e quantos concorrem agora |
| `POST` | `/admin/desafios/:id/sorteios` | `admin` | Sorteia na API, com `crypto`. O anterior continua no histórico |
| `GET` | `/admin/entregas` | `admin` | Filtros: `desafioId` (sem ele, todos os desafios), `regiao`, `uf`, `cidade`, `metaMetros`, `situacao`, `status`, `forma`, `cursor` |
| `PATCH` | `/admin/entregas/:inscricaoId/status` | `admin` | Muda com `statusEsperado`. `422 META_NAO_CONCLUIDA` |
| `PATCH` | `/admin/entregas/status` | `admin` | Várias de uma vez: `ids` (até 100), `status`, `statusEsperado`. Regras do lote abaixo |
| `POST` | `/admin/exportacoes` | `admin` | Devolve o arquivo em `xlsx`, `csv` ou `pdf`, com fórmulas neutralizadas |

Regras do lote, em `/admin/entregas/status` e `/admin/pedidos/status`:

- Responde `{ "alterados": [ids], "recusados": [ids] }`. Um item recusado não impede os outros.
- É recusado o que não existe, já saiu de `statusEsperado` ou não pode ir para `status`, pelas mesmas regras da mudança individual.
- Cada item alterado grava a própria auditoria. O lote nunca confirma pagamento.

Sem `metaMetros` e `modalidade`, ranking e premiação abrem na categoria com mais gente.

## Admin: vendas

| Método | Rota | Acesso | O que faz |
|---|---|---|---|
| `GET` | `/admin/medalhas` | `admin` | Produzidas, reservadas e livres por desafio |
| `PATCH` | `/admin/medalhas/:desafioId` | `admin` | Quantidade, preço e venda avulsa. `422 SEM_MEDALHA_LIVRE` |
| `GET` | `/admin/combos` | `admin` | Combos, economia e vendas |
| `POST` | `/admin/combos` | `admin` | Cria. `422 COMBO_SEM_DESCONTO` |
| `PUT` | `/admin/combos/:id` | `admin` | Edita, pausa ou ativa |
| `DELETE` | `/admin/combos/:id` | `admin` | Exclui. As compras feitas continuam valendo |
| `GET` | `/admin/compras-combos` | `admin` | Filtros: `status`, `semPagarDias` |
| `PATCH` | `/admin/compras-combos/:id/status` | `admin` | `pago` cria todas as inscrições na mesma transação |
| `GET` | `/admin/faturamento` | `admin` | Filtro: `mes` (`YYYY-MM`) |
| `GET` | `/admin/produtos` | `admin` | Produtos da loja |
| `POST` | `/admin/produtos` | `admin` | Cria |
| `PUT` | `/admin/produtos/:id` | `admin` | Edita. `422 SEM_ESTOQUE` ao ativar sem estoque |
| `GET` | `/admin/pedidos` | `admin` | Filtros: `status`, `regiao`, `uf`, `cidade`, `produtoId`, `de`, `ate`, `semPagarDias`, `cursor`. Traz `resumo` |
| `PATCH` | `/admin/pedidos/:id/status` | `admin` | Só para a etapa seguinte. Baixa o estoque ao virar `pago` |
| `PATCH` | `/admin/pedidos/status` | `admin` | Vários de uma vez, para `separado`, `enviado` ou `entregue`. Mesmas regras do lote de entregas |

Regras de `resumo` em `/admin/pedidos`:

- `itens` e `totalCentavos` não contam pedidos cancelados.
- `porUf` ignora `uf` e `cidade`, para os outros estados continuarem à vista, e vem do maior para o menor.
- `separacao` soma as unidades dos pedidos `pago`, qualquer que seja o `status` filtrado. Com `produtoId`, só a desse produto.
- `cidades` respeita `regiao` e `uf`. `regiao` é `norte`, `nordeste`, `centro_oeste`, `sudeste` ou `sul`; vale também em `/admin/entregas`.

## Admin: comunicação

| Método | Rota | Acesso | O que faz |
|---|---|---|---|
| `GET` | `/admin/desafios/:id/publicos` | `admin` | Grupos, quantidade, texto sugerido e exemplo |
| `GET` | `/admin/notificacoes` | `admin` | Enviadas |
| `POST` | `/admin/notificacoes` | `admin` | Envia para um grupo. Só para quem autorizou |
| `GET` | `/admin/notificacoes/automaticas` | `admin` | Mensagens que saem sozinhas |
| `PATCH` | `/admin/notificacoes/automaticas/:tipo` | `admin` | Liga ou desliga |

## Admin: patrocinadores

| Método | Rota | Acesso | O que faz |
|---|---|---|---|
| `GET` | `/admin/patrocinadores` | `admin` | Todos, na ordem do site, com `ativo` |
| `POST` | `/admin/patrocinadores` | `admin` | Cria, no fim da lista |
| `PUT` | `/admin/patrocinadores/:id` | `admin` | Edita, mostra ou esconde. `logoArquivoId: null` mantém o logo atual |
| `POST` | `/admin/patrocinadores/:id/posicao` | `admin` | `subir` ou `descer` dentro do mesmo nível. Devolve a lista |
| `DELETE` | `/admin/patrocinadores/:id` | `admin` | Exclui |
| `POST` | `/admin/logos` | `admin` | Envia o logo (multipart, campo `arquivo`, até 5 MB) e devolve o `id` |

`siteUrl` só aceita `https`.

Strava não tem rota: veja a seção 11 do `CLAUDE.md`.
