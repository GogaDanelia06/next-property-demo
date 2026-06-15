import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/PageHeader";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { projects } from "@/lib/content";
import { alternatesFor, type Locale } from "@/lib/i18n";

export function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Metadata {
  return {
    title: "Projects",
    description:
      "Explore NEXT's branded residences across Batumi, Tbilisi and Tatu City — from seafront Radisson Blu apartments to private villas.",
    alternates: alternatesFor(params.lang as Locale, "/projects"),
  };
}

export default function ProjectsPage({ params }: { params: { lang: string } }) {
  const locale = params.lang as Locale;
  return (
    <>
      <PageHeader
        seed="projects-index"
        eyebrow="Signature developments"
        title="Every NEXT address, in one place."
        intro="Fifteen branded developments across Georgia and Kenya — serviced, managed and built to earn."
      />
      <section className="bg-cream py-16">
        <Container>
          <ProjectsExplorer projects={projects} locale={locale} />
        </Container>
      </section>
    </>
  );
}
