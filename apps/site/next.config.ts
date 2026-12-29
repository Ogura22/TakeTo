import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site 100% estático: sai em apps/site/out e é publicado junto com o app
  // (landing na raiz, app em /app) por scripts/build-vercel.mjs.
  output: "export",
  // O pacote compartilhado é publicado como TypeScript puro.
  transpilePackages: ["@taketo/shared"],
  images: {
    // Sem servidor não há otimização sob demanda; as fotos de public/fotos já vão reduzidas.
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
