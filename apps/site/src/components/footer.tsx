import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 font-mono text-xs text-muted-foreground sm:flex-row sm:px-6">
        <span>© {new Date().getFullYear()} TakeTo</span>
        <span className="flex gap-4">
          <span>Equipamento esportivo de quem mora perto.</span>
          <Link href="/creditos" className="underline underline-offset-4 hover:text-ink">
            Créditos das fotos
          </Link>
        </span>
      </div>
    </footer>
  );
}
