import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/Media";
import { company, offices, sectionImages } from "@/lib/content";
import { alternatesFor, type Locale } from "@/lib/i18n";

export function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Metadata {
  return {
    title: "About",
    description:
      "Founded in 2018, Solara is Velarra's pioneer of hotel-branded residences — partnering with Belmara and Calvana across Velarra, the Marran Emirates and Zamara.",
    alternates: alternatesFor(params.lang as Locale, "/about-us"),
  };
}

const values = [
  {
    title: "Build with operators, not just builders",
    body: "Every project is designed around a hospitality brand from day one — because a managed residence is only as good as the team running it.",
  },
  {
    title: "Underwrite for the owner",
    body: "We choose markets and price points where the rental maths works, not just where land is cheap.",
  },
  {
    title: "Deliver, then prove it",
    body: "Completed, income-producing buildings are our best brochure. Track record over promises.",
  },
];

export default function AboutPage({ params }: { params: { lang: string } }) {
  const locale = params.lang as Locale;
  const base = `/${locale}`;
  return (
    <>
      <PageHeader
        seed="about-us"
        eyebrow="About Solara"
        title="Velarra's pioneer of branded residences."
        intro="Since 2018, Solara has partnered with the world's leading hospitality brands to build residences people want to own — and guests want to stay in."
      />

      <section className="bg-cream py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="max-w-2xl">
            <p className="font-display text-2xl font-light leading-snug text-ink">
              Solara was founded in 2018 with a simple conviction: a residence operated to
              five-star hotel standards is a better home and a better investment.
            </p>
            <p className="mt-6 leading-relaxed text-ink/70">
              That conviction made us the first developer in Velarra to build branded
              apartments in partnership with global hotel names — Belmara and Calvana
              among them. Today our portfolio spans more than fifteen developments and some
              3,900 branded hotel rooms, with projects in Maravel, Virenza, Halcyon City and Zamara&apos;s
              Nuvana City.
            </p>
            <p className="mt-6 leading-relaxed text-ink/70">
              We handle the full journey — design, construction, branding and ongoing
              management — so owners get a residence that runs itself and earns from day one.
            </p>
          </div>
          <Media
            seed="about-tower"
            src={sectionImages.about}
            alt="A Solara branded residence tower"
            className="aspect-[4/5]"
          />
        </Container>
      </section>

      <section className="bg-ink py-16 text-cream">
        <Container>
          <dl className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {company.stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-4xl font-light">{s.value}</dt>
                <dd className="mt-1 text-xs uppercase tracking-wider text-cream/55">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-cream py-20">
        <Container>
          <SectionHeading eyebrow="How we work" title="Three principles behind every project." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-ink/10 bg-white/60 p-7">
                <h3 className="font-display text-lg text-ink">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{v.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl bg-sand/60 p-8 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-xl text-ink">
                {offices.length} offices across {new Set(offices.map((o) => o.country)).size} countries.
              </p>
              <p className="mt-1 text-sm text-ink/60">
                {offices.map((o) => o.city).join(" · ")}
              </p>
            </div>
            <Button href={`${base}/contacts`}>Visit an office</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
