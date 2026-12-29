# TakeTo

Aluguel P2P de equipamentos esportivos (pranchas, bikes, SUP, ski, skate, camping).

## Estrutura

```
apps/mobile       App iOS + Android (Expo SDK 58, Expo Router, TypeScript)
apps/site         Landing page (Next.js 16, Tailwind 4)
packages/shared   Tipos de domínio, formatação (pt-BR) e dados de exemplo
```

Planejado: painel admin em Next.js e o back-end no Supabase
(Postgres + PostGIS, Auth, Storage, Realtime), com pagamentos via Asaas (split).

## Rodar

```bash
npm install          # na raiz, instala todos os workspaces
npm run mobile       # inicia o Expo; abra no Expo Go (iOS/Android) pelo QR code
npm run site         # landing page em http://localhost:3000
```

Antes de concluir uma mudança no app:

```bash
cd apps/mobile
npx @expo/agent-cli typecheck
npx @expo/agent-cli lint
```

Instale pacotes do app com `npx @expo/agent-cli install <pacote>` (escolhe a versão
compatível com o SDK). Veja `apps/mobile/AGENTS.md`.

## Landing page (apps/site)

Os botões levam ao app web. O endereço vem de `NEXT_PUBLIC_APP_URL`
(padrão: `http://localhost:8081`, o Expo local). Os números da página (cidades,
equipamentos, menor diária) saem de `@taketo/shared`. Inglês é o idioma padrão (`/`, `/credits`); português em `/pt` e `/pt/creditos`.

## Deploy na Vercel

Por enquanto é um projeto só: `npm run build:vercel` gera a landing estática na raiz
e o app web em `/app` (o `app.json` define `experiments.baseUrl = "/app"`), tudo em
`dist/`. O `vercel.json` manda qualquer rota `/app/*` para o app.

Para separar depois em dois projetos: no app, tirar o `baseUrl` e voltar o
`vercel.json` para `build:web`; criar um projeto para o site com Root Directory
`apps/site` e `NEXT_PUBLIC_APP_URL` apontando para o app; tirar `output: "export"`
do `next.config.ts` se quiser a otimização de imagens da Vercel.
