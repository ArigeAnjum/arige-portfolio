"use client";

import { Check, ExternalLink } from "lucide-react";
import { useState } from "react";
import { projects, type ProjectCategory } from "@/data/profile";
import { GitHubIcon } from "./Icons";
import { ProjectVisual } from "./ProjectVisual";
import { Section } from "./Section";

const filters: ("All" | ProjectCategory)[] = ["All", ...new Set(projects.map((p) => p.category))];

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      intro="Dashboards, learning platforms and financial interfaces built with Next.js and Tailwind CSS."
    >
      <div data-reveal role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              filter === f
                ? "border-brand bg-brand text-on-brand"
                : "border-line bg-surface text-muted hover:text-fg"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div data-reveal className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects
          .filter((p) => filter === "All" || p.category === filter)
          .map((p) => (
            <article key={p.title} className="card card-hover rise group flex flex-col overflow-hidden">
              <ProjectVisual kind={p.visual} />
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand">{p.subtitle}</p>
                <h3 className="mt-1.5 font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check size={15} className="mt-0.5 shrink-0 text-brand-2" /> {f}
                    </li>
                  ))}
                </ul>
                <ul aria-label="Tech stack" className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {p.stack.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
                {(p.liveUrl || p.repoUrl) && (
                  <div className="mt-4 flex gap-4 text-sm font-semibold">
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-brand">
                        <ExternalLink size={15} /> Live site
                      </a>
                    )}
                    {p.repoUrl && (
                      <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-brand">
                        <GitHubIcon size={15} /> Code
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
      </div>
    </Section>
  );
}
