// Lê as fotos de apps/mobile/assets/items e gera src/data/photos.generated.ts.
//
// Nome dos arquivos: <id do item>-<ordem>.<jpg|jpeg|png|webp>
//   ex.: i1-1.jpg, i1-2.jpg, i5-1.webp
// A primeira foto (ordem 1) é a capa usada nos cards.
//
// Rodar na raiz do repositório:  npm run photos

import { readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'assets', 'items');
const out = join(root, 'src', 'data', 'photos.generated.ts');

const pattern = /^(i\d+)-(\d+)\.(jpe?g|png|webp)$/i;
const byItem = new Map();
const ignored = [];

for (const file of readdirSync(dir)) {
  const m = file.match(pattern);
  if (!m) {
    if (!file.startsWith('.') && file !== 'README.md') ignored.push(file);
    continue;
  }
  const [, id, order] = m;
  if (!byItem.has(id)) byItem.set(id, []);
  byItem.get(id).push({ order: Number(order), file });
}

const ids = [...byItem.keys()].sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));
const lines = ids.map((id) => {
  const files = byItem
    .get(id)
    .sort((a, b) => a.order - b.order)
    .map((p) => `require('../../assets/items/${p.file}')`);
  return `  ${id}: [${files.join(', ')}],`;
});

writeFileSync(
  out,
  [
    '// Gerado por scripts/gen-photos.mjs — não edite à mão. Rode `npm run photos`.',
    '',
    'export const PHOTOS: Record<string, number[]> = {',
    ...lines,
    '};',
    '',
  ].join('\n'),
);

const total = ids.reduce((n, id) => n + byItem.get(id).length, 0);
console.log(`${total} fotos de ${ids.length} itens -> src/data/photos.generated.ts`);
if (ignored.length) console.log(`Ignorados (nome fora do padrão i<N>-<ordem>.jpg): ${ignored.join(', ')}`);
