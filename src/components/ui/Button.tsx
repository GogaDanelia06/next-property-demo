import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "light";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:cursor-not-allowed disabled:opacity-50";

const STYLES: Record<Variant, string> = {
  primary: "bg-gold text-ink hover:bg-gold-light",
  outline: "border border-ink/25 text-ink hover:border-ink/70",
  ghost: "text-ink hover:text-gold-dark",
  light: "border border-cream/40 text-cream hover:bg-cream hover:text-ink",
};

type Props = {
  href?: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ href, variant = "primary", className, children, ...rest }: Props) {
  const cls = cn(BASE, STYLES[variant], className);
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
