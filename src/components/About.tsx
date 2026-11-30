import { BrainCircuit, Database, GraduationCap, Layers, Users } from "lucide-react";
import { education, profile, strengths } from "@/data/profile";
import { Section } from "./Section";

const icons = { layers: Layers, database: Database, brain: BrainCircuit, users: Users };

export function About() {
  return (
    <Section id="about" eyebrow="About me" title="Frontend engineering, with an AI and research edge">
      <div className="grid gap-4 md:grid-cols-6">
        <div data-reveal className="card p-6 sm:p-8 md:col-span-4">
          <p className="text-lg leading-relaxed">{profile.summary}</p>
          <p className="mt-4 leading-relaxed text-muted">
            My project work includes admin dashboards, learning platforms and financial interfaces. In the
            lab, I guide undergraduate students through programming assignments, debugging and project work.
          </p>
        </div>

        <div data-reveal className="card p-6 md:col-span-2">
          <GraduationCap className="mb-4 text-brand" />
          <h3 className="font-display text-lg font-semibold">Education</h3>
          <ul className="mt-3 space-y-4">
            {education.map((e) => (
              <li key={e.degree}>
                <p className="text-sm font-semibold">{e.degree}</p>
                <p className="text-sm text-muted">{e.school}</p>
                <p className="mt-0.5 text-xs text-muted">
                  {e.period} · {e.note}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {strengths.map((s) => {
          const Icon = icons[s.icon];
          return (
            <div
              key={s.title}
              data-reveal
              className="card card-hover p-6 md:col-span-3"
            >
              <span className="mb-4 grid size-11 place-items-center rounded-xl bg-surface-2 text-brand">
                <Icon size={21} />
              </span>
              <h3 className="font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
