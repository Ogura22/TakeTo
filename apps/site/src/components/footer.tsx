import Link from "next/link";
import { PATHS, dict, type Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const t = dict[locale].rodape;
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 font-mono text-xs text-muted-foreground sm:flex-row sm:px-6">
        <span>© {new Date().getFullYear()} TakeTo</span>
        <span className="flex gap-4">
          <span>{t.slogan}</span>
          <Link href={PATHS.creditos[locale]} className="underline underline-offset-4 hover:text-ink">
            {t.creditos}
          </Link>
        </span>
      </div>
    </footer>
  );
}
