# Front do Desafio Virtual

Site, painel do participante e admin. Hoje os dados vêm de um mock que segue o contrato em `docs/api.md`.
As regras do projeto estão em `CLAUDE.md`.

Os dois arquivos são cópias: os originais são `backend/docs/api.md` e `CLAUDE.md`, na pasta que reúne front e back.
Mude o original e copie para cá. Um teste acusa quando ficam diferentes.

## Rodar

Precisa do Node 26. Com o nvm, `nvm use` lê a versão de `.nvmrc`.

```bash
cp .env.example .env.local
npm install
npm run dev        # http://localhost:3101
```

Os dados do mock ficam na memória: voltam ao início quando o servidor reinicia.

| Acesso de demonstração | Dados |
|---|---|
| Admin, `/admin` ou "Área do organizador" no fim do site | `admin@exemplo.com` e `desafio123` |
| Participante, `/consulta` | `(85) 95550-0142`, código `123456` |

## Conferir

```bash
npm run lint && npm run typecheck && npm test && npm run build
npm run test:e2e   # compila e usa a porta 3102
```

O Playwright precisa de um navegador: `npx playwright install chromium`, ou `PLAYWRIGHT_CHROMIUM_PATH` com um já instalado.

## Ligar no back

1. Em `.env.local`, use `USE_MOCK_API=false` e preencha `API_URL` e `BFF_SECRET`.
2. As telas não mudam. Toda chamada passa por `src/server/api/endpoints/`, e cada resposta é validada pelos schemas de `src/lib/validations/contract/`.
3. Resposta fora do contrato vira erro na tela. Mudou o contrato? Altere `api.md`, schema, mock e back juntos; `tests/contract` acusa rota que só existe de um lado.

## Limites do mock

- Pagamento, login com Google, código por WhatsApp e mensagens são simulados.
- O arquivo do Excel sai em CSV e o PDF é só texto: os definitivos são gerados no back.
- Imagens enviadas (capa, logo, comprovante) são validadas, mas não ficam guardadas.
