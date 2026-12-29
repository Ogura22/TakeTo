import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "outline" | "brand" | "ghost" | "ghost-light";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-ink text-white shadow-[3px_3px_0_var(--color-brand)] hover:translate-x-px hover:translate-y-px hover:shadow-[2px_2px_0_var(--color-brand)]",
  outline: "border border-[#cdd1d6] bg-white text-ink hover:border-ink",
  brand: "bg-brand text-white hover:bg-[#009470]",
  ghost: "text-ink hover:bg-muted",
  "ghost-light": "border border-white/60 text-white hover:bg-white/10",
};

/** Link com cara de botão: a landing só leva a outras páginas, nunca envia nada. */
export function ButtonLink({
  variant = "primary",
  size = "lg",
  className = "",
  children,
  ...props
}: ComponentProps<"a"> & { variant?: Variant; size?: "sm" | "lg" }) {
  const sizes = size === "lg" ? "h-12 px-5 text-[15px]" : "h-9 px-3.5 text-sm";
  return (
    <a
      className={`inline-flex items-center justify-center gap-2 rounded-md font-semibold whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${sizes} ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}

export function Eyebrow({ children, light = false, square = true }: { children: ReactNode; light?: boolean; square?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] ${light ? "text-white/55" : "text-muted-foreground"}`}
    >
      {square && <span className="size-2 bg-brand" />}
      {children}
    </p>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2 text-[23px] font-extrabold tracking-[-0.03em] text-ink ${className}`}>
      <span aria-hidden className="grid size-[26px] -rotate-8 place-items-center rounded-[7px] bg-brand text-[15px] text-white">
        ↗
      </span>
      <span>
        Take<span className="text-brand">To</span>
      </span>
    </span>
  );
}
