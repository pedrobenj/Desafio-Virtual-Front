# CLAUDE.md: Desafio Virtual

Guia único do projeto (front, back e produto). Leia inteiro antes de escrever código.
Base: o padrão da Vertex (Next + Nest), adaptado a este produto.

**Estado em 22/12/2026:** o front existe em `frontend/`, com mock no lugar da API, e o contrato está em `backend/docs/api.md`. Prontos: site, painel do participante e todas as telas do admin (a do Strava só explica por que está desligado). O back ainda não existe. Atualize este arquivo quando algo mudar.

Marcação usada: **[D]** decidido por Pedro · **[P]** proposta, vale até alguém mudar · **[?]** em aberto, pergunte antes de implementar.

---

## 1. O produto

Plataforma de desafios virtuais de corrida, caminhada e bicicleta. A pessoa escolhe uma meta em km, paga, registra os km ao longo do período e recebe a medalha.

- **[D]** Produto separado da Vertex. Nada de código, banco, marca ou credencial compartilhados.
- **[D]** Substitui o sistema que o cliente usa hoje (marca "Desafio Virtual Correr e Viver"). Replicar todas as funções, com visual melhor e animações.
- **[D]** Um organizador na primeira versão, com os dados já separados por organizador.
- **[D]** O cliente trabalha só pelo celular. Mobile é prioridade **também no admin**.
- **[D]** Next.js no front e NestJS no back.

**Referências**
- Protótipo: https://claude.ai/artifact/Ge28954ojHkzANUE9ZKrJG (é a referência visual; dados fictícios)
- `referencias/`: vídeos do sistema atual. **Contêm dados pessoais reais.** Nunca copie nomes, telefones ou endereços para código, seeds, testes, prints ou documentos, e nunca versione a pasta.
- As telas que não aparecem nos vídeos são proposta e precisam ser conferidas com o cliente: inscrição pública, participantes, conferência, ranking, premiação, sorteio, medalhas, combos (admin e página pública), compras de combos, faturamento, loja, notificações, Strava e configurar desafio.

## 2. Regras de ouro

1. **Contrato primeiro.** Escreva a rota em `backend/docs/api.md` antes do front e do back. Na Vertex, os dois lados nasceram separados sobre um mock e divergiram em papéis, status e rotas. Aqui o mock segue o mesmo contrato e é testado contra ele.
2. **Celular primeiro.** Toda tela, inclusive do admin, nasce e é testada em 360 px. Tabela no celular vira lista de cards.
3. **O back decide, o front mostra.** Preço, status, km válido, posição e permissão são calculados na API.
4. **Toda tabela de negócio tem `organizador_id`** e toda consulta filtra por ele. O valor vem da sessão ou do domínio acessado, nunca do corpo da requisição.
5. **Pagamento só muda por webhook validado** ou por ação manual do admin com auditoria. A tela de retorno nunca confirma nada.
6. **Sem dado pessoal** em log, URL, mensagem de erro, seed ou print.
7. **Sem segredo no repositório.** Só `.env.example`, com valores vazios.
8. **Pergunte a Pedro** antes de fazer push, merge, abrir PR, mexer em produção, enviar mensagem a gente real ou decidir um item **[?]**.

## 3. Pastas e portas [P]

```
Desafio-virtual/
├── CLAUDE.md
├── referencias/          # vídeos do sistema atual, fora do git
├── plan/                 # fases e decisoes.md
├── frontend/             # Next.js: site, participante e admin
└── backend/              # NestJS + PostgreSQL
    ├── src/              # camadas da seção 8, com as migrations
    └── docs/             # api.md (contrato), prd.md, modelo-de-dados.md, decisions/ (ADRs)
```

| Serviço | Porta local | Motivo |
|---|---|---|
| Front | 3101 | A Vertex usa 3001 |
| API | 3100 (`/api/v1`) | A Vertex usa 3000 |
| PostgreSQL (Docker) | 5442 | Não disputar porta com outros bancos |

## 4. Tecnologias [P]

Mesmas versões principais da Vertex, para reaproveitar padrões já testados.

| Lado | Escolha |
|---|---|
| Comum | Node 26, TypeScript 5 estrito, Zod 4, ESLint, Prettier |
| Front | Next.js 16 (App Router), React 19, Tailwind 4, shadcn/ui + Radix, TanStack Query 5, Zustand 5, React Hook Form, Motion (`motion/react`), sonner, date-fns |
| Back | NestJS 11, PostgreSQL 16, TypeORM **[D]**, migrations do TypeORM, Argon2, pino |
| Testes | Vitest + Testing Library + Playwright (front), Jest (back) |

Já existem Nest 12 e TypeScript 7. Migrar é decisão à parte **[?]**, não faça no meio de outra tarefa.

**Next 16 muda APIs conhecidas.** Antes de codar, leia `frontend/node_modules/next/dist/docs/`. Exemplos: `middleware.ts` virou `proxy.ts`; `cookies()`, `headers()`, `params` e `searchParams` são assíncronos.

Não usar: NextAuth, Prisma, Redux, acesso ao banco pelo front.

## 5. Como rodar (alvo da Fase 0)

```bash
# backend/
cp .env.example .env
npm install
npm run db:up && npm run db:migrate && npm run db:seed
npm run start:dev            # API
npm run start:worker:dev     # jobs, em outro terminal

# frontend/
cp .env.example .env.local
npm install
npm run dev                  # http://localhost:3101
```

Antes de dar uma tarefa por pronta:

```bash
# backend/
npm run lint && npm run typecheck && npm run arch:check && npm test && npm run test:integration && npm run build
# frontend/
npm run lint && npm run typecheck && npm test && npm run build
```

Rode `test:e2e` quando mexer em inscrição, pagamento, login ou registro de km. Ao corrigir uma falha, rode de novo só o que falhou.

---

## 6. Domínio

### Vocabulário
Use estes nomes no banco, na API e na conversa.

| Termo | Significado |
|---|---|
| `organizador` | Dono dos desafios. Hoje, só um |
| `desafio` | Evento com início, fim, preço, metas e medalha |
| `meta` | Distância a cumprir, em um desafio e modalidade |
| `modalidade` | `corrida_caminhada` ou `bicicleta` |
| `participante` | Pessoa, identificada pelo WhatsApp dentro do organizador |
| `inscricao` | Participante + desafio + meta |
| `registro_km` | Um lançamento de distância em uma data |
| `marco` | 25%, 50%, 75% e 100% da meta |
| `entrega` | Envio ou retirada da medalha |
| `combo` | Vários desafios vendidos juntos |

### Status

| Entidade | Status |
|---|---|
| Desafio | `em_breve`, `em_andamento`, `finalizado`: **calculados pelas datas**, não gravados. `publicado` é campo à parte |
| Inscrição | `aguardando_pagamento`, `pago`, `cortesia`, `cancelado`, `reembolsado` |
| Entrega da medalha | `pendente`, `separada`, `enviada`, `entregue` |
| Pedido da loja | `aguardando`, `pago`, `separado`, `enviado`, `entregue`, `cancelado` |

Transição sempre com `UPDATE … WHERE status = <esperado> RETURNING`, com histórico na mesma transação.

### Regras [P]
- **Metas:** 25, 50, 75, 100, 150, 200 e 300 km, configuráveis por desafio.
- **Inscrição ativa** = `pago` ou `cortesia`. Só ela registra km, entra no ranking, no sorteio e na distribuição de medalhas.
- **Registro de km:** data dentro do período do desafio e nunca futura. Máximo por registro, prazo para lançamento atrasado, foto obrigatória e correção pelo participante são configurações do desafio.
- **Progresso** = soma dos registros válidos. A barra para em 100%, mas o total real continua contando.
- **Ranking:** separado por desafio, meta e modalidade. Ordena por km; no empate, quem atingiu o total primeiro. O público mostra só primeiro nome e inicial do sobrenome.
- **Média diária necessária** = km restantes ÷ dias restantes, contando hoje.
- **Marcos** disparam uma vez por inscrição (`UNIQUE (inscricao_id, marco)`). Corrigir km para baixo não repete a comemoração.
- **Estoque de medalha:** livres = produzidas − reservadas. Reserva e venda avulsa travam a linha para não vender a mais.
- **Combo pago** cria todas as inscrições na mesma transação. Ou cria todas, ou nenhuma.
- **Sorteio** entre inscrições ativas, com gerador seguro (`crypto`), gravando lista elegível, resultado, autor e hora. Não se refaz sem deixar rastro.
- **Lançamento e ajuste de km pelo admin** grava autor e motivo.

### Unidades
- Dinheiro: inteiro em **centavos**.
- Distância: inteiro em **metros**. A tela converte para km com vírgula ("12,5 km").
- Dia: texto `YYYY-MM-DD`. Instante: `timestamptz` em UTC. Fuso de negócio: `America/Fortaleza`.
- Telefone: E.164 (`+55…`). CEP: 8 dígitos.

### Falhas do sistema atual que não podem voltar
- Cidade em texto livre: preencher cidade e UF pelo CEP, com código do IBGE e correção manual em lista.
- Desafio futuro aparecendo como "Em andamento".
- Dashboard com 0 km apesar de haver registros: dashboard, painel e ranking usam a mesma consulta.
- Quem sabe o WhatsApp de alguém parece conseguir editar os km dessa pessoa (seção 9).

---

## 7. Telas

**Público e participante** (sem conta e sem senha)

| Rota | Tela |
|---|---|
| `/` | Desafios abertos, combos, como funciona, consulta, patrocinadores |
| `/desafios/[slug]` | Detalhe, metas, medalha, preço |
| `/desafios/[slug]/inscricao` | 3 passos: meta e modalidade; dados e CEP; Pix ou cartão |
| `/inscricao/[codigo]` | Situação do pagamento |
| `/consulta` | Entrada pelo WhatsApp |
| `/painel`, `/painel/[codigo]` | Progresso, marcos, posição, dias, média, grupo, histórico, registrar km, compartilhar, coleção de medalhas |
| `/desafios/[slug]/ranking` | Ranking público, se ativado no desafio |
| `/combos` | Combos à venda |
| `/combos/[id]/inscricao` | 3 passos: meta de cada desafio; dados e CEP; Pix ou cartão |
| `/combos/compras/[codigo]` | Situação do pagamento do combo |
| `/loja` | Produtos e pedido |

**Admin** (`/admin`, sempre `noindex`)

| Grupo | Telas |
|---|---|
| Dia a dia | Início (Para fazer hoje e dashboard por desafio), Inscrições, Registrar km |
| Cadastros | Desafios, Configurar desafio, Participantes, Conferência de cadastros, Patrocinadores |
| Resultados | Relatórios, Ranking, Premiação final, Sorteio |
| Vendas | Medalhas, Combos, Compras de combos, Faturamento, Loja |
| Comunicação | Notificações, Strava |

- Navegação no celular: barra inferior com as áreas mais usadas e "Mais" para o resto.
- Exportação em Excel, CSV e PDF é gerada no back. Neutralize células de texto que começam com `=`, `+`, `-` ou `@` (injeção de fórmula).

---

## 8. Backend

**[D]** 23/12/2026: Clean Architecture em camadas, com TypeORM. Um processo para a API e outro para o worker. O detalhe está em `backend/CLAUDE.md`.

### Domínios [P]
`organizador` · `administracao` (login, papéis, auditoria) · `catalogo` (desafio, metas, configuração) · `participante` · `inscricao` · `quilometragem` (registros, progresso, marcos, ranking) · `pagamento` · `medalha` (estoque, entrega) · `combo` · `premiacao` (classificação final, sorteio) · `loja` · `comunicacao` · `relatorio` · `lgpd` · `strava` (última fase) · `saude`

### Estrutura

```
src/
├── main.ts, worker.ts      # pontos de entrada: API e worker
├── application/<domínio>/  # casos de uso e serviços; configurações de ambiente em application/config
├── domain/<domínio>/       # entidades, agregados, value objects e contratos de repositório
├── infrastructure/         # http/<domínio>, persistence/<domínio> (TypeORM), auth e integrações
└── modules/                # composição dos módulos Nest (providers, wiring)
test/                       # testes e configurações do Jest
```

- Dependências: `infrastructure → application → domain`. `domain` não conhece Nest, TypeORM nem HTTP. `modules` só monta as peças. O `arch:check` (dependency-cruiser) barra o resto no CI.
- Um domínio só escreve nas próprias tabelas e fala com outro só por porta. Leituras de vários domínios (dashboard, relatórios) usam portas de leitura ou views aprovadas.
- Controller valida, chama o caso de uso e devolve um presenter. Sem regra e sem banco.
- Transação pelo `UnitOfWork`. **Nenhuma chamada externa dentro de transação.**
- Efeito que precisa sobreviver a queda (WhatsApp, e-mail) vai para a tabela `notificacao` (outbox) na mesma transação; o worker envia.

### Convenções
- Domínio em português, termos técnicos em inglês: `registrar-km.use-case.ts`, `typeorm-inscricao.repository.ts`, `inscricao.presenter.ts`. Caso de uso tem um método `executar()`.
- Sem `any`, sem `enum` do TypeScript (use união de literais), sem prefixo `I`, sem sufixo `Impl`. Import absoluto só com `@/`.
- DTO em Zod `.strict()`. Nunca devolver entidade ou linha do banco direto.
- Hora vem do `Clock` injetado ou do `now()` do banco, nunca de `new Date()` em regra.
- Erro de negócio é `DomainError` com código estável.

### API
- Prefixo `/api/v1`, JSON com chaves em português, rotas no plural.
- Sucesso: o recurso direto, sem envelope `{ data }`. Lista: `{ "items": [], "nextCursor": null }`, com limite máximo de 100.
- Erro: `{ "error": { "codigo", "mensagem", "detalhes", "requestId" } }`. O front decide por `codigo`, nunca pelo texto.
- `400` validação, `401` sem sessão, `403` sem permissão, `404` inexistente ou de outro organizador, `409` conflito, `422` regra de negócio, `429` limite.
- Consulta por WhatsApp é `POST`, para o número não ir para a URL.
- O front já envia `Idempotency-Key` ao criar inscrição, compra de combo, pedido, registro de km, sorteio e notificação.

### Banco
- Migrations do TypeORM em `src/infrastructure/persistence/migrations`. **Nunca altere uma já aplicada**: crie outra. `synchronize` sempre desligado.
- `snake_case`, tabela no singular, constraint com nome (`uq_`, `fk_`, `ck_`, `ix_`), `SELECT` com colunas explícitas.
- Unicidade sempre por organizador, por exemplo `UNIQUE (organizador_id, whatsapp)`. Chave estrangeira composta com `organizador_id` entre tabelas de negócio.
- A regra crítica também existe no banco (`CHECK`, `UNIQUE`), não só no código.
- Conferir `EXPLAIN` em ranking, dashboard e relatórios.

### Pagamento [P: Mercado Pago, como na Vertex]
- Pix e cartão no ambiente do provedor. Dado de cartão nunca passa pelo nosso servidor.
- Webhook: validar assinatura, gravar o evento com chave única, buscar o pagamento no provedor, conferir valor e referência, aplicar a transição. Repetir não muda nada.
- Travar sempre na ordem inscrição → pagamento.
- Pagamento após cancelamento, em dobro ou com valor diferente não confirma: vai para conferência no admin.
- Expiração de inscrição não paga, conciliação e estorno rodam no worker, com trava para não executar em dobro.

---

## 9. Segurança e LGPD

- **Admin:** login por e-mail e senha (Argon2) e Google. Access token curto, refresh com rotação, cookies `HttpOnly`, `Secure`, `SameSite`, proteção CSRF. Papéis conferidos na API, não só no menu.
- **Participante:** ver o painel pede só o WhatsApp, como hoje. **[P]** Editar, excluir ou registrar km e ver endereço pede código enviado por WhatsApp. Sem o código, telefone e endereço aparecem mascarados.
- A consulta tem limite por IP e por número, e responde igual para número inexistente.
- Todo acesso a dados testa isolamento: organizador A nunca lê B.
- Ação do admin que muda dinheiro, status, km ou dado pessoal grava auditoria (quem, quando, antes, depois).
- Fotos de comprovante e de perfil: armazenamento privado, link temporário, tipo e tamanho validados, metadados (GPS) removidos.
- Coletar só o necessário. O sistema atual não mostrou CPF; peça só se o provedor de pagamento ou a nota fiscal exigir **[?]**.
- Consentimento de mensagens separado do aceite do regulamento. Titular pode pedir acesso, correção e exclusão.

---

## 10. Frontend

### Estrutura

```
src/
├── app/
│   ├── (public)/         # site, inscrição, consulta, painel, loja
│   ├── admin/
│   └── actions/          # server actions por domínio
├── components/{ui,brand,layout,motion}/
├── server/api/           # api-client, sessão, endpoints/, mocks/ (tudo server-only)
├── lib/{env.ts,utils,validations}/
├── hooks/  hooks/data/   # TanStack Query
├── stores/  types/  enums/  animations/
```

Componentes de uma tela ficam em `components/` ao lado da rota.

### Next como intermediário (BFF)
- O navegador **nunca** chama a API Nest. O caminho é componente → server action ou Server Component → `server/api` → Nest.
- O front envia `X-BFF-Secret` e repassa o IP em `X-Forwarded-For`. A API só confia nesse IP quando o segredo confere.
- Renovação da sessão do admin em `proxy.ts`, uma por vez. Toda leitura do admin chama `requireAdminSession()`.
- Desafios públicos usam cache com tags; inscrição, painel e admin usam `no-store`.
- `USE_MOCK_API=true` liga o mock. Proibido em produção.

### Convenções
- Arquivo em kebab-case, componente em PascalCase, **um componente por arquivo**. Item de `.map()` vira componente próprio.
- Função auxiliar em `lib/utils/`, schema em `lib/validations/`, tipo em `.interface.ts`, enumeração em `.enum.ts`.
- Código em inglês; chaves da API em português, como no contrato; texto da tela em português.
- Server Component por padrão. `'use client'` só onde há interação.
- Toda busca de dados trata **quatro estados**: carregando (`Skeleton` no formato final), erro (`ServerError` com tentar de novo), vazio (com próximo passo) e sucesso.
- Server action confere a sessão, valida com Zod e devolve `HttpResponse<T>`: `{ status, data?, error?, code?, title? }`.
- Query keys centralizadas em `lib/utils/query-keys.ts`, incluindo os filtros.
- Filtro, ordenação e paginação no servidor, com estado em Zustand e debounce. **Não usar parâmetros de URL.** Nunca guardar dado pessoal em `localStorage`.
- Formulário: React Hook Form + Zod, botão desabilitado ao enviar, erro junto do campo.
- `Drawer` no celular e `Dialog` no computador, sempre com `useCloseOnRouteChange`.
- Ação destrutiva pede confirmação. Ação reversível mostra toast com "Desfazer".

### Celular
- Testar em 360, 390 e 1280 px. Sem rolagem horizontal da página.
- Área de toque de pelo menos 44 px; ação principal ao alcance do polegar; respeitar `safe-area`.
- Campo com fonte de 16 px ou mais (evita zoom no iPhone) e teclado certo (`inputMode`).
- Perder a conexão não apaga o que foi digitado.
- Meta: Lighthouse mobile ≥ 90 nas páginas públicas.

### Identidade visual [P: protótipo]

Marca: "Correr e Viver", com a assinatura "Desafio Virtual". Logos em `frontend/public/brand`, ícones em `public/icons`, imagem de compartilhamento em `public/og`. Na tela, use `SiteLogo` (`horizontal`, `inline` ou `symbol`).

| Token | Valor | Uso |
|---|---|---|
| `brand` | `#2A2170` | Cor principal |
| `brand-dark` | `#171433` | Texto sobre cor clara |
| `cta` | `#FF6A1F` | Ação principal, com texto escuro |
| `highlight` | `#FFC02E` | Medalha e conquista |
| `sky` | `#2FB8FF` | Destaque sobre fundo escuro |
| `chart` | `#2B7FD0` | Gráficos |
| `background` | `#000000` no escuro, `#F5F4FB` no claro | Fundo de todas as telas |
| `panel` | `#2A2170` no escuro, `#5145A8` no claro | Quadros de destaque, sempre com texto claro (`on-panel`) |

- Títulos em Barlow Condensed 800 itálico; texto em Barlow. Fontes por `next/font`.
- **[D]** 23/12/2026: modo escuro (fundo preto) é o padrão e o claro é opcional, no site e no admin. A escolha fica no aparelho, com `ThemeToggle`. Toda tela nova é conferida nos dois.
- Use tokens, não valores soltos. A marca do organizador vem de configuração, não fica fixa no componente.
- Contraste AA. Status nunca só pela cor. Foco visível e navegação por teclado.

### Animações
- Assinatura do produto: medalha que acende conforme o progresso, corredor na pista, confete nos marcos, números que contam.
- Variantes em `src/animations`, componentes em `components/motion`. Animar só `transform` e `opacity`.
- 150 a 300 ms na interface; até cerca de 1,5 s em comemoração, sem bloquear o uso.
- Respeitar `prefers-reduced-motion`. No admin, animação discreta.

---

## 11. Strava: não planeje em cima dele

O [acordo de API do Strava](https://www.strava.com/legal/api), conferido em 22/12/2026, só permite mostrar os dados de um usuário a ele mesmo, ainda que sejam públicos no Strava. Usar esses km no ranking ou no admin é risco de violação.

- O núcleo é o **registro manual**, com foto quando o desafio exigir. O produto funciona inteiro sem Strava.
- Aplicativo novo começa limitado a 1 atleta, e passar de 10 exige [revisão do Strava](https://developers.strava.com/docs/rate-limits/).
- Fica na última fase, desligado por padrão, e só começa com resposta escrita do Strava sobre este uso **[?]**.

## 12. WhatsApp

- Envio automático só por provedor oficial **[?]**, com modelos aprovados, consentimento e opção de sair.
- Enquanto não houver provedor: link `wa.me` com a mensagem pronta, enviada pelo organizador.
- Em desenvolvimento e teste, o envio é sempre simulado.

## 13. Testes

| Tipo | Cobre |
|---|---|
| Unitário | Regras de km, marcos, ranking, datas, dinheiro |
| Integração | Repositórios e transações em PostgreSQL real, isolamento por organizador |
| Concorrência | Última medalha, webhook repetido, combo, dois registros juntos |
| Contrato | Mock e API obedecem aos mesmos schemas |
| E2E em tela de celular | Inscrição → pagamento → registro de km → 100% → entrega |

- Teste comportamento, não implementação. Pessoas sempre fictícias. Relógio fixo.
- Nunca pule ou apague um teste para passar.
- Correção de bug começa por um teste que falha.

## 14. Variáveis de ambiente

Validadas com Zod na partida; se faltar, o processo não sobe. Lidas só em `backend/src/application/config` e `frontend/src/lib/env.ts`.

- **Back:** `DATABASE_URL`, `BFF_SECRET`, `JWT_SECRET`, `ENCRYPTION_KEY`, `PUBLIC_SITE_URL`, `MERCADO_PAGO_ACCESS_TOKEN`, `MERCADO_PAGO_WEBHOOK_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `STORAGE_*`, `WHATSAPP_*`, `EMAIL_*`
- **Front:** `API_URL`, `BFF_SECRET`, `USE_MOCK_API`, `NEXT_PUBLIC_SITE_URL`

`NEXT_PUBLIC_` é visível para qualquer pessoa: nunca use em segredo.

## 15. Git

- Branch por tarefa. Commits convencionais com escopo: `feat(quilometragem): registra km com foto`.
- CI: lint, typecheck, `arch:check`, testes e build dos dois lados.
- Mudança de contrato altera `api.md`, back, front e mock no mesmo PR.
- Decisão técnica importante vira ADR em `backend/docs/decisions/`. Decisão de produto vai para `plan/decisoes.md`, com data e autor.

---

## 16. Fases [P]

| Fase | Entrega | Pronta quando |
|---|---|---|
| 0. Base | Repositório, Docker, CI, contrato, modelo de dados, tokens visuais | Os dois lados sobem e o CI passa |
| 1. Admin e desafios | Login, papéis, desafios, configuração, site público | O cliente cria e publica um desafio pelo celular |
| 2. Inscrição e pagamento | 3 passos, Pix e cartão, webhook, inscrições no admin | Um pagamento de teste vira inscrição paga |
| 3. Km e painel | Consulta, painel, marcos, histórico, ranking, lançamento pelo admin | Um participante vai de 0 a 100% |
| 4. Operação | Relatórios, exportações, medalhas, entrega, premiação, sorteio, participantes, conferência | O cliente encerra um desafio sem o sistema antigo |
| 5. Vendas | Combos, loja, faturamento | Combo pago cria as inscrições |
| 6. Comunicação | WhatsApp automático e, se liberado, Strava | Mensagem de marco chega a quem autorizou |
| 7. Virada | Migração dos dados atuais, publicação | Totais conferem com o sistema antigo |

Não comece uma fase com a anterior quebrada.

## 17. Em aberto [?]

**Com o cliente**
1. Frete incluso ou à parte. O preço visto no sistema atual foi R$ 49,99.
2. Conferência das telas que não aparecem nos vídeos.
3. Textos, regulamento e política de privacidade.
4. Conta do provedor de pagamento e domínio.
5. Como exportar os dados do sistema atual.
6. Uso de personagens conhecidos nos nomes e medalhas (Batman, Flash e outros). Pode exigir licença dos donos da marca; confirmar antes de divulgar.

**Com Pedro**
1. Código por WhatsApp para alterar km (seção 9).
2. Provedor de WhatsApp, e-mail, armazenamento e hospedagem.
3. Nest 11 ou 12.
4. Nome do produto e crédito "Desenvolvido por Pedro Benjamin" no rodapé, como na Vertex.

## 18. Antes de entregar

- [ ] Contrato, back, front e mock iguais
- [ ] Filtro por `organizador_id` com teste de isolamento
- [ ] Quatro estados na tela, conferida em 360 px
- [ ] Teclado, contraste e `prefers-reduced-motion`
- [ ] Nenhum dado pessoal em log, URL, seed ou print
- [ ] Migration nova, sem alterar antiga
- [ ] Lint, typecheck, testes e build passando
- [ ] Este arquivo atualizado, se a regra mudou
