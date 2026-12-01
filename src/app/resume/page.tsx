import type { Metadata } from "next";
import Link from "next/link";
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  research,
  skillGroups,
} from "@/data/profile";
import { resumePhone } from "./phone";
import { PrintButton } from "./PrintButton";

export const metadata: Metadata = {
  title: `Resume — ${profile.name}`,
  description: `Resume of ${profile.name}, ${profile.headline}.`,
  alternates: { canonical: "/resume" },
};

/**
 * Header band with a section-label rail. The text stays in a single top-to-bottom
 * order, which is easier for applicant tracking systems than side-by-side columns.
 */
export default function Resume() {
  const links = [profile.linkedin, profile.github].filter(Boolean);

  return (
    <div className="min-h-screen bg-bg py-6 print:bg-white print:py-0">
      <div className="no-print mx-auto mb-4 flex max-w-[210mm] flex-wrap justify-between gap-3 px-4">
        <Link href="/" className="btn btn-ghost">
          ← Back to portfolio
        </Link>
        <PrintButton />
      </div>

      <main className="resume-sheet mx-auto max-w-[210mm] bg-white p-4 text-[9.6pt] leading-[1.45] text-slate-700 shadow-xl sm:p-8 [print-color-adjust:exact] [-webkit-print-color-adjust:exact]">
        <header className="rounded-xl bg-slate-900 px-6 py-5 text-white">
          <h1 className="font-display text-[23pt] font-bold leading-tight">{profile.name}</h1>
          <p className="mt-0.5 text-[10.5pt] font-semibold text-teal-300">
            Software Engineer · MERN Stack Developer · MS (AI) Candidate
          </p>
          <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 border-t border-white/20 pt-2.5 text-[9pt] text-slate-200">
            <li>{profile.location}</li>
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            {resumePhone && <li>{resumePhone}</li>}
            {links.map((url) => (
              <li key={url}>
                <a href={url}>{url.replace(/^https:\/\/(www\.)?/, "")}</a>
              </li>
            ))}
          </ul>
        </header>

        <Block title="Profile">
          <p>
            Software engineer and MERN stack developer with a Bachelors in Software Engineering and 2.5+ years of
            experience, including building responsive, production-grade web interfaces with React.js,
            Next.js, TypeScript and Tailwind CSS. Currently a Lab Instructor at the National University of Computer and Emerging Sciences, FAST Islamabad, and
            an MS (AI) student researching tiny object detection for lightweight UAV detectors.
          </p>
        </Block>

        <Block title="Skills">
          <dl className="space-y-0.5">
            {skillGroups.map((g) => (
              <div key={g.title} className="grid sm:grid-cols-[38mm_1fr] print:grid-cols-[38mm_1fr]">
                <dt className="font-semibold text-slate-900">{g.title === "Also" ? "Other" : g.title}</dt>
                <dd>{g.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block title="Experience">
          {experience.map((job) => (
            <Entry key={job.company} title={job.role} subtitle={job.company} date={job.period}>
              <ul className="mt-0.5 list-disc pl-4 marker:text-teal-600">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Entry>
          ))}
        </Block>

        <Block title="Projects">
          {projects.map((p) => (
            <div key={p.title} className="mb-1.5 break-inside-avoid last:mb-0">
              <p>
                <strong className="text-slate-900">{p.title}</strong>
                <span className="text-teal-700"> · {p.subtitle}</span>
              </p>
              <p>
                {p.features.join(", ")}. <span className="text-slate-500">{p.stack.join(" · ")}</span>
              </p>
            </div>
          ))}
        </Block>

        <Block title="Research">
          <div className="break-inside-avoid">
            <p className="font-bold text-slate-900">{research.title}</p>
            <p className="text-teal-700">
              Submitted to the {research.venue}. Supervisor: {research.supervisor}.
            </p>
            <ul className="mt-0.5 list-disc pl-4 marker:text-teal-600">
              <li>Studied YOLOv8n (3.14M parameters) on VisDrone across 21 degradation conditions (blur, noise, low light).</li>
              <li>Training on degraded images improved robustness on seen degradations by 2.8 points.</li>
              <li>Paired clean and degraded views improved tiny-object recall by about 1 point at no inference cost.</li>
              <li>{research.review}</li>
            </ul>
          </div>
        </Block>

        <Block title="Education">
          {education.map((e) => (
            <Entry key={e.degree} title={e.degree} subtitle={`${e.school} · ${e.note}`} date={e.period} />
          ))}
        </Block>

        <Block title="Training &amp; Certifications">
          <ul className="list-disc pl-4 marker:text-teal-600">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Block>
      </main>
    </div>
  );
}

/** Section label sits in a left rail on wide screens and in print; it stacks on phones. */
function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-4 gap-y-1 border-b border-slate-200 py-3 last:border-b-0 sm:grid-cols-[32mm_1fr] print:grid-cols-[32mm_1fr]">
      <h2 className="font-display text-[9.6pt] font-bold uppercase tracking-[0.1em] text-teal-700">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function Entry({
  title,
  subtitle,
  date,
  children,
}: {
  title: string;
  subtitle: string;
  date: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-2 break-inside-avoid last:mb-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <h3 className="font-bold text-slate-900">{title}</h3>
        <span className="text-[8.8pt] font-semibold text-slate-500">{date}</span>
      </div>
      <p className="text-teal-700">{subtitle}</p>
      {children}
    </div>
  );
}
