import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { gradientFor } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  intro,
  seed = "page",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  seed?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{ backgroundImage: gradientFor(seed) }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, #ffffff 0 1px, transparent 1px 26px)",
        }}
      />
      <Container className="py-24 text-cream md:py-28">
        {eyebrow ? <span className="eyebrow text-gold-light">{eyebrow}</span> : null}
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-light leading-[1.08] tracking-tightish sm:text-5xl">
          {title}
        </h1>
        {intro ? (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/75">{intro}</p>
        ) : null}
      </Container>
    </section>
  );
}
