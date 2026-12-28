# TakeTo

Aluguel P2P de equipamentos esportivos (pranchas, bikes, SUP, ski, skate, camping).

## Estrutura

```
apps/mobile       App iOS + Android (Expo SDK 58, Expo Router, TypeScript)
packages/shared   Tipos de domínio, formatação (pt-BR) e dados de exemplo
```

Planejado: `apps/web` (site e painel admin em Next.js) e o back-end no Supabase
(Postgres + PostGIS, Auth, Storage, Realtime), com pagamentos via Asaas (split).

## Rodar

```bash
npm install          # na raiz, instala todos os workspaces
npm run mobile       # inicia o Expo; abra no Expo Go (iOS/Android) pelo QR code
```

Antes de concluir uma mudança no app:

```bash
cd apps/mobile
npx @expo/agent-cli typecheck
npx @expo/agent-cli lint
```

Instale pacotes do app com `npx @expo/agent-cli install <pacote>` (escolhe a versão
compatível com o SDK). Veja `apps/mobile/AGENTS.md`.
