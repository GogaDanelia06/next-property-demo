import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Subtle on-load fade-up. Respects prefers-reduced-motion (see globals.css). */
export function Reveal({
  delay = 0,
  className,
  children,
}: {
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("animate-fade-up", className)} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
