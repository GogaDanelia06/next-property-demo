import Link from "next/link";
import Image from "next/image";
import { Media } from "@/components/Media";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { ProjectCard } from "@/components/ProjectCard";
import {
  company,
  featuredProjects,
  investmentLocations,
  heroImage,
  sectionImages,
} from "@/lib/content";
import type { Metadata } from "next";
import { getDict, alternatesFor, type Locale } from "@/lib/i18n";
import { gradientFor } from "@/lib/utils";

export function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Metadata {
  return { alternates: alternatesFor(params.lang as Locale, "") };
}

export default function HomePage({ params }: { params: { lang: string } }) {
  const locale = params.lang as Locale;
  const t = getDict(locale);
  const base = `/${locale}`;
  const featured = featuredProjects();

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-br from-ink/90 via-ink/78 to-ink/62"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-ink/80 to-transparent"
        />
        <Container className="flex min-h-[88vh] flex-col justify-center py-24 text-cream">
          <Reveal>
            <span className="eyebrow text-gold-light">{t.hero.eyebrow}</span>
          </Reveal>
          {/* H1 is the LCP element — render at full opacity immediately (no entrance fade) */}
          <h1 className="mt-5 max-w-4xl font-display text-5xl font-light leading-[1.04] tracking-tightish sm:text-6xl md:text-7xl">
            {t.hero.title}
          </h1>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/75">
              {t.hero.subtitle}
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button href={`${base}/projects`} variant="primary">
                {t.cta.explore}
              </Button>
              <Button href={`${base}/contacts`} variant="light">
                {t.cta.call}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={360}>
            <dl className="mt-20 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-8 border-t border-cream/15 pt-10 sm:grid-cols-4">
              {company.stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-display text-3xl font-light text-cream sm:text-4xl">
                    {s.value}
                  </dt>
                  <dd className="mt-1 text-xs uppercase tracking-wider text-cream/55">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      {/* Brand partners */}
      <section className="border-b border-ink/10 bg-cream py-10">
        <Container className="flex flex-col items-center gap-6 text-center">
          <p className="text-xs uppercase tracking-wider2 text-ink/45">
            In partnership with the world&apos;s leading hospitality brands
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 font-display text-2xl font-light text-ink/70">
            <span>Belmara</span>
            <span className="text-ink/20">/</span>
            <span>Calvana</span>
            <span className="text-ink/20">/</span>
            <span>Solara</span>
          </div>
        </Container>
      </section>

      {/* Featured projects */}
      <section className="bg-cream py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow={t.sections.projects}
              title="Residences that work while you live."
              intro="Each Solara development is operated to hotel standards, so ownership stays effortless and income keeps flowing."
            />
            <Link
              href={`${base}/projects`}
              className="link-underline mb-2 text-sm font-medium text-gold-dark"
            >
              {t.cta.viewAll} →
            </Link>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={i * 90}>
                <ProjectCard project={p} locale={locale} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Where to invest */}
      <section className="bg-sand/60 py-24">
        <Container>
          <SectionHeading
            eyebrow={t.sections.invest}
            title="Four markets. One disciplined strategy."
            intro="We build where tourism, tax and demand align — so the numbers hold up long after the brochure."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {investmentLocations.map((loc, i) => (
              <Reveal key={loc.slug} delay={i * 80}>
                <Link
                  href={`${base}/invest`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-ink/10 bg-cream p-6 transition-colors hover:border-gold"
                >
                  <div>
                    <h3 className="font-display text-xl font-normal text-ink">{loc.city}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/60">{loc.blurb}</p>
                  </div>
                  <dl className="mt-6 flex gap-5 border-t border-ink/10 pt-4">
                    {loc.stats.slice(0, 2).map((s) => (
                      <div key={s.label}>
                        <dt className="font-display text-lg text-gold-dark">{s.value}</dt>
                        <dd className="text-[0.68rem] uppercase tracking-wider text-ink/45">
                          {s.label}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Property management / hands-off ownership */}
      <section className="bg-cream py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Media
              seed="management-suite"
              src={sectionImages.management}
              alt="Managed Solara residence interior"
              className="aspect-[4/3]"
            />
          </Reveal>
          <Reveal delay={120}>
            <div>
              <SectionHeading
                eyebrow={t.sections.management}
                title="You own it. We run it."
                intro="Our in-house management arm handles guests, housekeeping, maintenance and payouts — so your residence earns from day one without you lifting a finger."
              />
              <ul className="mt-8 space-y-4">
                {[
                  "Professional rental programme with hotel-grade service",
                  "Transparent monthly payouts and owner dashboard",
                  "Full maintenance, furnishing and guest management",
                  "Use your residence whenever you like",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-ink/75">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-9">
                <Button href={`${base}/property-management`} variant="outline">
                  How management works
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden bg-ink py-24 text-cream">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-60"
          style={{ backgroundImage: gradientFor("cta-advisor") }}
        />
        <Container className="flex flex-col items-center gap-8 text-center">
          <SectionHeading
            align="center"
            light
            eyebrow={t.sections.contact}
            title="Let's find your address."
            intro="Tell us your budget and goals — an advisor will put together a shortlist and the numbers behind it."
          />
          <div className="flex flex-wrap justify-center gap-4">
            <Button href={`${base}/contacts`} variant="primary">
              {t.cta.call}
            </Button>
            <a
              href={company.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/40 px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-cream hover:text-ink"
            >
              WhatsApp us
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
