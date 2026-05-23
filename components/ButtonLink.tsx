import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  ariaLabel?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  ariaLabel,
}: ButtonLinkProps) {
  const variants = {
    primary:
      "bg-slate-950 text-white shadow-lg shadow-slate-950/20 hover:bg-slate-800",
    secondary:
      "border border-cyan-300 bg-white text-slate-950 hover:border-cyan-500 hover:bg-cyan-50",
    light:
      "border border-white/30 bg-white text-slate-950 hover:bg-cyan-50",
  };

  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold transition ${variants[variant]}`}
    >
      {children}
    </a>
  );
}
