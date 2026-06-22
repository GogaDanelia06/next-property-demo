import Link from "next/link";
import { Media } from "@/components/Media";
import { formatUsd } from "@/lib/utils";
import { imageFor, type Project } from "@/lib/content";
import { getDict, type Locale } from "@/lib/i18n";

export function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const t = getDict(locale);
  return (
    <Link
      href={`/${locale}/projects/${project.slug}`}
      className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
    >
      <div className="overflow-hidden rounded-2xl">
        <Media
          seed={project.slug}
          src={imageFor(project.slug)}
          alt={project.name}
          className="aspect-[4/5] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          eyebrow={project.brand === "Solara" ? project.category : `${project.brand} branded`}
          label={project.name}
        >
          <span className="absolute right-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-[0.62rem] font-medium uppercase tracking-wider text-ink">
            {project.status}
          </span>
        </Media>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-normal text-ink transition-colors group-hover:text-gold-dark">
            {project.name}
          </h3>
          <p className="mt-0.5 text-sm text-ink/55">
            {project.city}, {project.country}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[0.6rem] uppercase tracking-wider text-ink/40">{t.labels.from}</p>
          <p className="text-sm font-medium text-ink">{formatUsd(project.priceFrom)}</p>
          {project.roi ? <p className="text-xs text-gold-dark">{project.roi}% ROI</p> : null}
        </div>
      </div>
    </Link>
  );
}
