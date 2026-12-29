// Build único para a Vercel: landing (Next.js, estática) na raiz e app web (Expo) em /app.
// Quando o site e o app virarem projetos separados na Vercel, este script deixa de ser usado.
import { execSync } from "node:child_process";
import { cpSync, existsSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const out = join(root, "dist");

function run(cmd, env = {}) {
  console.log(`\n> ${cmd}`);
  execSync(cmd, { cwd: root, stdio: "inherit", env: { ...process.env, ...env } });
}

// Os botões da landing levam ao app no mesmo domínio.
run("npm run build --workspace @taketo/site", { NEXT_PUBLIC_APP_URL: "/app" });
// O app.json define experiments.baseUrl = "/app".
run("npm exec --workspace @taketo/mobile -- expo export --platform web");

rmSync(out, { recursive: true, force: true });
cpSync(join(root, "apps/site/out"), out, { recursive: true });
cpSync(join(root, "apps/mobile/dist"), join(out, "app"), { recursive: true });

for (const f of ["index.html", "credits.html", "pt.html", "pt/creditos.html", "app/index.html"]) {
  if (!existsSync(join(out, f))) throw new Error(`Faltou ${f} no build`);
}
console.log(`\nPronto: ${out} (landing na raiz, app em /app)`);
