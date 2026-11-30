import { experience } from "@/data/profile";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <ol className="relative space-y-6 border-l border-line pl-6 sm:pl-10">
        {experience.map((job) => (
          <li key={`${job.role}-${job.company}`} data-reveal className="relative">
            <span
              aria-hidden
              className={`absolute top-7 -left-[31px] size-3.5 rounded-full border-2 border-brand sm:-left-[47px] ${
                job.current ? "bg-brand ring-4 ring-brand/20" : "bg-bg"
              }`}
            />
            <article className="card card-hover p-6 sm:p-7">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-display text-xl font-semibold">{job.role}</h3>
                  <p className="mt-0.5 font-medium text-brand">{job.company}</p>
                </div>
                <p className="chip w-fit shrink-0">{job.period}</p>
              </div>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-brand">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <ul aria-label="Skills used" className="mt-5 flex flex-wrap gap-2">
                {job.tags.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
