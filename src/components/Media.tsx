import Image from "next/image";
import type { ReactNode } from "react";
import { cn, gradientFor } from "@/lib/utils";

/**
 * Image surface with a deterministic premium gradient as the background. When
 * `src` is provided, a next/image is layered on top (object-cover); if it ever
 * fails to load, the gradient shows through — so the demo never looks broken.
 */
export function Media({
  seed,
  src,
  alt = "",
  label,
  eyebrow,
  className,
  rounded = true,
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  children,
}: {
  seed: string;
  src?: string;
  alt?: string;
  label?: string;
  eyebrow?: string;
  className?: string;
  rounded?: boolean;
  priority?: boolean;
  sizes?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden bg-ink",
        rounded && "rounded-2xl",
        className,
      )}
      style={{ backgroundImage: gradientFor(seed) }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.10]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, #ffffff 0 1px, transparent 1px 24px)",
          }}
        />
      )}

      {eyebrow || label ? (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5">
            {eyebrow ? (
              <span className="text-[0.6rem] font-semibold uppercase tracking-wider2 text-gold-light">
                {eyebrow}
              </span>
            ) : null}
            {label ? (
              <span className="font-display text-lg font-light text-cream">{label}</span>
            ) : null}
          </div>
        </>
      ) : null}

      {children}
    </div>
  );
}
