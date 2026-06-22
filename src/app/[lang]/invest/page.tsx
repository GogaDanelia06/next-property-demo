import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/Reveal";
import { investmentLocations } from "@/lib/content";
import { alternatesFor, type Locale } from "@/lib/i18n";

export function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Metadata {
  return {
    title: "Investment",
    description:
      "Why invest with Solara: branded operation, tax-efficient markets and a managed-income model across Maravel, Virenza, Halcyon City and Zamara.",
    alternates: alternatesFor(params.lang as Locale, "/invest"),
  };
}

const pillars = [
  {
    title: "Branded operation",
    body: "Residences run to the standards of Belmara and Calvana — higher occupancy, higher nightly rates, lower vacancy risk.",
  },
  {
    title: "Tax-efficient markets",
    body: "We build where the fundamentals favour owners: low or zero income tax, residency incentives and strong tourism demand.",
  },
  {
    title: "Managed income",
    body: "Our in-house team handles the rental operation end-to-end, so your return is hands-off from the day you complete.",
  },
];

export default function InvestPage({ params }: { params: { lang: string } }) {
  const locale = params.lang as Locale;
  const base = `/${locale}`;
  return (
    <>
      <PageHeader
        seed="invest"
        eyebrow="Where to invest"
        title="A disciplined approach to property income."
        intro="Solara only builds where tourism, tax and demand align — and only with operators that protect your yield."
      />

      <section className="bg-cream py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <div className="h-full rounded-2xl border border-ink/10 bg-white/60 p-7">
                  <span className="font-display text-3xl font-light text-gold-dark">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-xl text-ink">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sand/60 py-20">
        <Container>
          <SectionHeading
            eyebrow="The markets"
            title="Four locations, chosen on the numbers."
          />
          <div className="mt-12 space-y-5">
            {investmentLocations.map((loc, i) => (
              <Reveal key={loc.slug} delay={i * 70}>
                <div className="grid items-center gap-6 rounded-2xl border border-ink/10 bg-cream p-7 md:grid-cols-[1.6fr_1fr]">
                  <div>
                    <h3 className="font-display text-2xl font-light text-ink">{loc.city}</h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/65">
                      {loc.blurb}
                    </p>
                  </div>
                  <dl className="flex gap-8 md:justify-end">
                    {loc.stats.map((s) => (
                      <div key={s.label}>
                        <dt className="font-display text-2xl text-gold-dark">{s.value}</dt>
                        <dd className="text-[0.68rem] uppercase tracking-wider text-ink/45">
                          {s.label}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream py-20">
        <Container className="flex flex-col items-center gap-7 text-center">
          <SectionHeading
            align="center"
            eyebrow="Run the numbers"
            title="Want a projection for a specific unit?"
            intro="We'll build a personalised ROI model — purchase price, rental projection, fees and net yield — for any Solara residence."
          />
          <Button href={`${base}/contacts`}>Request an ROI projection</Button>
        </Container>
      </section>
    </>
  );
}
