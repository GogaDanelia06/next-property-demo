import Link from "next/link";
import { company, nav, projects, offices } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const base = `/${locale}`;
  const year = 2026;

  return (
    <footer className="bg-ink text-cream">
      <div className="container-content grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="font-display text-2xl font-semibold tracking-[0.28em]">Solara</span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
            {company.tagline} Branded residences across Velarra, the Marran Emirates and Zamara.
          </p>
          <div className="mt-6 flex gap-4 text-sm text-cream/70">
            <a href={company.social.instagram} className="hover:text-gold-light" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href={company.social.facebook} className="hover:text-gold-light" target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href={company.social.linkedin} className="hover:text-gold-light" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider2 text-gold-light">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
            {nav.map((item) => (
              <li key={item.key}>
                <Link href={`${base}${item.href}`} className="hover:text-cream">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider2 text-gold-light">Projects</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
            {projects.slice(0, 6).map((p) => (
              <li key={p.slug}>
                <Link href={`${base}/projects/${p.slug}`} className="hover:text-cream">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider2 text-gold-light">Contact</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
            <li>
              <a href={`tel:${company.phoneHref}`} className="hover:text-cream">
                {company.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="hover:text-cream">
                {company.email}
              </a>
            </li>
            <li className="pt-2 text-cream/50">
              {offices.length} offices · {offices.map((o) => o.city).slice(0, 4).join(", ")} &amp; more
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-content flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/45 sm:flex-row">
          <p>© {year} {company.legalName}. All rights reserved.</p>
          <p className="text-cream/35">
            Concept demo · Solara is a fictional brand created for a portfolio.
          </p>
        </div>
      </div>
    </footer>
  );
}
