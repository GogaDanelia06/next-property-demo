import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/Media";
import { ProjectCard } from "@/components/ProjectCard";
import { getProject, projects, company, imageFor, galleryFor } from "@/lib/content";
import { getDict, alternatesFor, type Locale } from "@/lib/i18n";
import { formatUsd } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { lang: string; slug: string };
}): Metadata {
  const project = getProject(params.slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.name,
    description: project.short,
    alternates: alternatesFor(params.lang as Locale, `/projects/${project.slug}`),
    openGraph: { title: project.name, description: project.short },
  };
}

export default function ProjectDetailPage({
  params,
}: {
  params: { lang: string; slug: string };
}) {
  const locale = params.lang as Locale;
  const t = getDict(locale);
  const base = `/${locale}`;
  const project = getProject(params.slug);
  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  const facts: { label: string; value: string }[] = [
    { label: t.labels.from, value: formatUsd(project.priceFrom) },
    ...(project.roi ? [{ label: t.labels.roi, value: `${project.roi}%` }] : []),
    { label: t.labels.beds, value: project.beds },
    { label: t.labels.delivery, value: project.delivery },
    { label: t.labels.status, value: project.status },
  ];

  const availability =
    project.status === "Completed"
      ? "https://schema.org/LimitedAvailability"
      : "https://schema.org/InStock";
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: project.name,
    description: project.short,
    address: {
      "@type": "PostalAddress",
      addressLocality: project.city,
      addressCountry: project.country,
    },
    offers: {
      "@type": "AggregateOffer",
      lowPrice: project.priceFrom,
      priceCurrency: "USD",
      availability,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <Image
          src={imageFor(project.slug)}
          alt={project.name}
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/55 to-ink/30"
        />
        <Container className="flex min-h-[60vh] flex-col justify-end py-20 text-cream">
          <nav className="mb-6 text-sm text-cream/60">
            <Link href={`${base}/projects`} className="hover:text-cream">
              Projects
            </Link>{" "}
            <span className="px-1">/</span> {project.name}
          </nav>
          <span className="eyebrow text-gold-light">
            {project.brand === "Solara" ? project.category : `${project.brand} branded · ${project.category}`}
          </span>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-light leading-[1.05] sm:text-6xl">
            {project.name}
          </h1>
          <p className="mt-4 text-lg text-cream/75">
            {project.city}, {project.country}
          </p>
        </Container>
      </section>

      {/* Facts bar */}
      <section className="border-b border-ink/10 bg-cream">
        <Container>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 py-8 sm:grid-cols-3 md:grid-cols-5">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-[0.68rem] uppercase tracking-wider text-ink/45">
                  {f.label}
                </dt>
                <dd className="mt-1 font-display text-xl font-normal text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Body */}
      <section className="bg-cream py-20">
        <Container className="grid gap-14 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <p className="max-w-2xl font-display text-2xl font-light leading-snug text-ink">
              {project.short}
            </p>
            <p className="mt-6 max-w-2xl leading-relaxed text-ink/70">{project.description}</p>

            <h2 className="mt-12 text-xs font-semibold uppercase tracking-wider2 text-gold-dark">
              Highlights
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {project.highlights.map((h) => (
                <li
                  key={h}
                  className="flex gap-3 rounded-xl border border-ink/10 bg-white/60 px-4 py-3 text-sm text-ink/75"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {h}
                </li>
              ))}
            </ul>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {galleryFor(project.slug).map((image, i) => (
                <Media
                  key={i}
                  seed={`${project.slug}-${i}`}
                  src={image}
                  alt={`${project.name} — gallery ${i + 1}`}
                  className="aspect-[4/5]"
                />
              ))}
            </div>
          </div>

          {/* Sticky enquiry card */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-ink/10 bg-white p-7 shadow-sm">
              <p className="text-xs uppercase tracking-wider text-ink/45">{t.labels.from}</p>
              <p className="mt-1 font-display text-3xl font-light text-ink">
                {formatUsd(project.priceFrom)}
              </p>

              <div className="mt-5">
                <div className="flex items-center justify-between text-xs text-ink/55">
                  <span>{project.soldPct}% {t.labels.sold}</span>
                  <span>{project.status}</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sand">
                  <div
                    className="h-full rounded-full bg-gold"
                    style={{ width: `${project.soldPct}%` }}
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3">
                <Button href={`${base}/contacts`} variant="primary" className="w-full">
                  {t.cta.book}
                </Button>
                <a
                  href={`tel:${company.phoneHref}`}
                  className="inline-flex w-full items-center justify-center rounded-full border border-ink/20 px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink/60"
                >
                  {company.phone}
                </a>
              </div>
              <p className="mt-4 text-center text-xs text-ink/45">
                Free consultation · flexible payment plans
              </p>
            </div>
          </aside>
        </Container>
      </section>

      {/* Other projects */}
      <section className="bg-sand/60 py-20">
        <Container>
          <h2 className="font-display text-2xl font-light text-ink">More Solara residences</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <ProjectCard key={p.slug} project={p} locale={locale} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
