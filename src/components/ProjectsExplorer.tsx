"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project, ProjectStatus } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type StatusFilter = "All" | ProjectStatus;

export function ProjectsExplorer({
  projects,
  locale,
}: {
  projects: Project[];
  locale: Locale;
}) {
  const cities = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.city)))],
    [projects],
  );
  const statuses: StatusFilter[] = ["All", "Selling", "Under construction", "Completed"];

  const [city, setCity] = useState("All");
  const [status, setStatus] = useState<StatusFilter>("All");

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) => (city === "All" || p.city === city) && (status === "All" || p.status === status),
      ),
    [projects, city, status],
  );

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-ink/10 pb-6">
        <FilterRow label="Location">
          {cities.map((c) => (
            <Chip key={c} active={city === c} onClick={() => setCity(c)}>
              {c}
            </Chip>
          ))}
        </FilterRow>
        <FilterRow label="Status">
          {statuses.map((s) => (
            <Chip key={s} active={status === s} onClick={() => setStatus(s)}>
              {s}
            </Chip>
          ))}
        </FilterRow>
      </div>

      <p className="mt-6 text-sm text-ink/50">
        {filtered.length} {filtered.length === 1 ? "residence" : "residences"}
      </p>

      <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <ProjectCard key={p.slug} project={p} locale={locale} />
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-ink/50">
          No residences match those filters yet — try widening your search.
        </p>
      ) : null}
    </div>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs uppercase tracking-wider text-ink/40">{label}</span>
      {children}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full px-4 py-1.5 text-sm transition-colors",
        active
          ? "bg-ink text-cream"
          : "border border-ink/15 text-ink/70 hover:border-ink/40",
      )}
    >
      {children}
    </button>
  );
}
