import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/Reveal";
import { gradientFor } from "@/lib/utils";
import { alternatesFor, type Locale } from "@/lib/i18n";

export function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Metadata {
  return {
    title: "Property management",
    description:
      "Solara's in-house property management runs your residence end-to-end — guests, housekeeping, maintenance and transparent payouts.",
    alternates: alternatesFor(params.lang as Locale, "/property-management"),
  };
}

const steps = [
  {
    title: "You complete the purchase",
    body: "Choose a unit and a payment plan. We handle furnishing to a brand-ready standard.",
  },
  {
    title: "We onboard the residence",
    body: "Photography, listing across channels, pricing strategy and brand-standard setup.",
  },
  {
    title: "Guests check in",
    body: "Our team manages bookings, check-in, housekeeping and 24/7 guest support.",
  },
  {
    title: "You get paid",
    body: "Transparent monthly payouts with a live owner dashboard — fully hands-off.",
  },
];

const benefits = [
  "Hotel-grade service standards",
  "Dynamic pricing for peak occupancy",
  "Full maintenance & housekeeping",
  "Owner dashboard with live earnings",
  "Use your residence whenever you like",
  "Single point of contact",
];

export default function PropertyManagementPage({ params }: { params: { lang: string } }) {
  const locale = params.lang as Locale;
  const base = `/${locale}`;
  return (
    <>
      <PageHeader
        seed="property-management"
        eyebrow="Hands-off ownership"
        title="You own it. We run it."
        intro="A complete management service that turns your residence into income without the workload."
      />

      <section className="bg-cream py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div className="h-full rounded-2xl border border-ink/10 bg-white/60 p-6">
                  <span className="font-display text-3xl font-light text-gold-dark">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-lg text-ink">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sand/60 py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div
            className="aspect-[4/3] rounded-3xl"
            style={{ backgroundImage: gradientFor("management-dashboard") }}
          />
          <div>
            <SectionHeading
              eyebrow="What's included"
              title="Everything, handled."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {benefits.map((b) => (
                <li key={b} className="flex gap-3 text-sm text-ink/75">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <Button href={`${base}/contacts`}>Talk to the management team</Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
