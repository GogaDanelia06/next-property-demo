export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Format a USD price as a compact "from" figure, e.g. 185000 -> "$185,000". */
export function formatUsd(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Deterministic premium gradient for a given seed (project slug / city).
 * Produces an on-brand dark "render plate" so the demo looks intentional
 * without depending on external photography. Real renders drop in here.
 */
export function gradientFor(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 360;
  }
  const base = 200 + (hash % 40); // deep teal/blue band
  const accent = 28 + (hash % 14); // warm gold band
  return [
    `radial-gradient(120% 120% at 15% 10%, hsl(${accent} 45% 30% / 0.55), transparent 55%)`,
    `radial-gradient(120% 120% at 85% 90%, hsl(${base} 35% 22% / 0.85), transparent 60%)`,
    `linear-gradient(135deg, #11161d 0%, #1b232d 45%, #0d1115 100%)`,
  ].join(", ");
}
