# clone-tabnews-ia

Repositório privado no GitHub: `HudsonAlves/clone-tabnews-ia` (branch principal: `main`).

## Stack

- Next.js 16 com React 19
- App Router (diretório `app/`). Não usar `pages/`.
- JavaScript (sem TypeScript)
- PostgreSQL 19.0 no Docker (`compose.yaml`), com as credenciais locais em `.env.development`
- Dependências com versões fixadas no `package.json` (instalar com `--save-exact`)

## Comandos

- `docker compose up -d --wait` — sobe o banco de dados local
- `npm run dev` — servidor de desenvolvimento (porta 3000)
- `npm run build` — build de produção
- `npm run start` — serve o build de produção
- `npm test` — sobe o banco, faz o build e roda os testes com o Vitest
- `npm run lint` — verifica o código com o ESLint
- `npm run format` — formata os arquivos com o Prettier
- `npm run format:check` — verifica se os arquivos estão formatados com o Prettier

## Convenções

- Escrever textos, commits e comunicação em português.
- Toda rota precisa de um teste e2e em `tests/` que acesse o servidor e o banco de verdade, sem mocks.
- Hook de pre-commit (Husky + lint-staged) roda o ESLint e o Prettier nos arquivos em stage. Avisos do ESLint também bloqueiam o commit (`--max-warnings=0`).
