import { BookText, FlaskConical } from "lucide-react";
import { research } from "@/data/profile";
import { Section } from "./Section";

export function Research() {
  return (
    <Section id="research" eyebrow="Research" title="AI research in computer vision">
      <article data-reveal className="card overflow-hidden p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold text-on-brand">
            {research.status}
          </span>
          <span className="chip">{research.model}</span>
        </div>

        <h3 className="mt-5 flex items-start gap-3 font-display text-2xl font-bold leading-snug sm:text-3xl">
          <FlaskConical className="mt-1 hidden shrink-0 text-brand sm:block" size={28} />
          {research.title}
        </h3>
        <p className="mt-3 text-sm text-muted">
          Submitted to the {research.venue} · Supervisor: {research.supervisor}
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {research.findings.map((f) => (
            <div key={f.value} className="rounded-2xl border border-line bg-surface-2 p-5">
              <p className="font-display text-4xl font-bold text-gradient">{f.value}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.label}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 flex items-start gap-3 border-t border-line pt-6 text-sm leading-relaxed">
          <BookText size={18} className="mt-0.5 shrink-0 text-brand-2" />
          {research.review}
        </p>
      </article>
    </Section>
  );
}
