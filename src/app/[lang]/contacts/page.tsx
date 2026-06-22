import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { company, offices, projects } from "@/lib/content";
import { gradientFor } from "@/lib/utils";
import { alternatesFor, type Locale } from "@/lib/i18n";

export function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Metadata {
  return {
    title: "Contacts",
    description:
      "Speak to a Solara advisor. Offices in Maravel, Virenza, Lysander, Suvanti, Halcyon City and Nuvana City. Call +44 20 7946 0188 or request a callback.",
    alternates: alternatesFor(params.lang as Locale, "/contacts"),
  };
}

export default function ContactsPage() {
  return (
    <>
      <PageHeader
        seed="contacts"
        eyebrow="Speak to an advisor"
        title="Let's talk about your next address."
        intro="Tell us your goals and budget — we'll prepare a shortlist with the numbers behind it. Offices across six cities, one team."
      />

      <section className="bg-cream py-20">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          {/* Details + offices */}
          <div>
            <div className="flex flex-col gap-3 text-lg">
              <a
                href={`tel:${company.phoneHref}`}
                className="font-display text-3xl font-light text-ink hover:text-gold-dark"
              >
                {company.phone}
              </a>
              <a
                href={`mailto:${company.email}`}
                className="text-ink/70 hover:text-gold-dark"
              >
                {company.email}
              </a>
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="text-ink/70 hover:text-gold-dark"
              >
                WhatsApp →
              </a>
            </div>

            <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2">
              {offices.map((o) => (
                <div key={`${o.city}-${o.country}`} className="bg-cream p-5">
                  <p className="text-[0.68rem] uppercase tracking-wider text-gold-dark">
                    {o.region}
                  </p>
                  <p className="mt-1 font-display text-lg text-ink">
                    {o.city}, {o.country}
                  </p>
                  <p className="mt-1 text-sm text-ink/60">{o.address}</p>
                  <p className="mt-1 text-xs text-ink/45">{o.hours}</p>
                </div>
              ))}
            </div>

            <div
              className="mt-6 flex aspect-[16/7] items-center justify-center rounded-2xl text-sm text-cream/70"
              style={{ backgroundImage: gradientFor("offices-map") }}
            >
              <span className="rounded-full bg-ink/40 px-4 py-2 backdrop-blur">
                Interactive map · 6 office locations
              </span>
            </div>
          </div>

          {/* Form */}
          <div>
            <ContactForm projectNames={projects.map((p) => p.name)} />
          </div>
        </Container>
      </section>
    </>
  );
}
