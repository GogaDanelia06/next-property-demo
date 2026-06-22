import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/PageHeader";
import { Media } from "@/components/Media";
import { alternatesFor, type Locale } from "@/lib/i18n";

export function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Metadata {
  return {
    title: "News",
    description: "Latest from Solara — launches, construction milestones and market insight.",
    alternates: alternatesFor(params.lang as Locale, "/news"),
  };
}

const articles = [
  {
    slug: "belmara-topping-out",
    category: "Milestone",
    date: "May 2026",
    title: "Belmara Apartments reaches topping-out in Maravel",
    excerpt:
      "The seafront tower hits its full height ahead of schedule, with interiors fit-out beginning this summer.",
    image: "/images/tower-1.jpg",
  },
  {
    slug: "calvana-launch",
    category: "Launch",
    date: "Apr 2026",
    title: "Calvana Residences opens its second release",
    excerpt:
      "Strong demand prompts an early second release of studios and one-beds under flexible payment plans.",
    image: "/images/tower-2.jpg",
  },
  {
    slug: "nuvana-city-groundbreaking",
    category: "Expansion",
    date: "Mar 2026",
    title: "Solara Amani breaks ground in Zamara's Nuvana City",
    excerpt:
      "Our first East African development begins construction inside the 5,000-acre special economic zone.",
    image: "/images/exterior-3.jpg",
  },
  {
    slug: "maravel-tourism-record",
    category: "Market",
    date: "Feb 2026",
    title: "Maravel posts a record tourism season — what it means for owners",
    excerpt:
      "Higher occupancy and nightly rates continue to support branded-residence yields on the Azure Coast.",
    image: "/images/coast-1.jpg",
  },
  {
    slug: "owner-dashboard",
    category: "Product",
    date: "Jan 2026",
    title: "New owner dashboard brings live earnings to your phone",
    excerpt:
      "Owners can now track bookings, occupancy and monthly payouts in real time across all Solara residences.",
    image: "/images/interior-1.jpg",
  },
  {
    slug: "halcyon-expansion",
    category: "Expansion",
    date: "Dec 2025",
    title: "Solara confirms Halcyon City pipeline for branded residences",
    excerpt:
      "Marina Quarter site secured as Solara extends its branded model into the Middle East's deepest market.",
    image: "/images/city-2.jpg",
  },
];

export default function NewsPage() {
  return (
    <>
      <PageHeader
        seed="news"
        eyebrow="News & insight"
        title="What's happening at Solara."
        intro="Launches, construction milestones and the market context behind them."
      />

      <section className="bg-cream py-20">
        <Container>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <article key={a.slug}>
                <div className="overflow-hidden rounded-2xl">
                  <Media seed={a.slug} src={a.image} alt={a.title} className="aspect-[16/10]" />
                </div>
                <div className="mt-4 flex items-center gap-3 text-xs uppercase tracking-wider text-ink/45">
                  <span className="text-gold-dark">{a.category}</span>
                  <span>·</span>
                  <span>{a.date}</span>
                </div>
                <h2 className="mt-2 font-display text-xl font-normal leading-snug text-ink">
                  {a.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{a.excerpt}</p>
              </article>
            ))}
          </div>

          <p className="mt-14 text-center text-xs text-ink/40">
            Sample editorial content for the demo — real articles migrate from the existing site.
          </p>
        </Container>
      </section>
    </>
  );
}
