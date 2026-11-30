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
import { PrintButton } from "./PrintButton";

export const metadata: Metadata = {
  title: `Resume — ${profile.name}`,
  description: `Resume of ${profile.name}, ${profile.headline}.`,
  alternates: { canonical: "/resume" },
};

/** Single-column, text-based layout so applicant tracking systems can parse it. */
export default function Resume() {
  const contact = [
    profile.location,
    profile.email,
    profile.showPhone ? profile.phone : "",
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-bg py-6 print:bg-white print:py-0">
      <div className="no-print mx-auto mb-4 flex max-w-[210mm] flex-wrap justify-between gap-3 px-4">
        <Link href="/" className="btn btn-ghost">
          ← Back to portfolio
        </Link>
        <PrintButton />
      </div>

      <main className="resume-sheet mx-auto max-w-[210mm] bg-white px-6 py-8 text-[10.2pt] leading-[1.42] text-neutral-800 shadow-xl sm:px-12">
        <header>
          <h1 className="font-display text-[22pt] font-bold leading-tight text-neutral-950">{profile.name}</h1>
          <p className="font-semibold text-indigo-800">
            Software Engineer · MERN Stack Developer (React / Next.js) · MS (AI) Candidate
          </p>
          <p className="mt-1 text-[9.4pt]">
            {contact.join("  |  ")}
            {"  |  "}
            <a href={profile.linkedin}>{profile.linkedin.replace("https://www.", "")}</a>
            {profile.github && (
              <>
                {"  |  "}
                <a href={profile.github}>{profile.github.replace("https://", "")}</a>
              </>
            )}
          </p>
        </header>

        <Block title="Summary">
          <p>
            Software engineer and MERN stack developer with a BS in Software Engineering and 2.5+ years of
            experience, including building responsive, production-grade web interfaces with React.js,
            Next.js, TypeScript and Tailwind CSS. Currently a Lab Instructor at FAST-NUCES Islamabad and an MS (AI) student
            researching tiny object detection for lightweight UAV detectors.
          </p>
        </Block>

        <Block title="Technical Skills">
          {skillGroups.map((g) => (
            <p key={g.title}>
              <strong>{g.title === "Also" ? "Other" : g.title}:</strong> {g.skills.join(", ")}
            </p>
          ))}
        </Block>

        <Block title="Experience">
          {experience.map((job) => (
            <div key={job.company} className="mb-2 break-inside-avoid last:mb-0">
              <p className="flex flex-wrap justify-between gap-x-3">
                <span>
                  <strong>{job.role}</strong> — {job.company}
                </span>
                <span className="text-neutral-600">{job.period}</span>
              </p>
              <ul className="list-disc pl-5">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </Block>

        <Block title="Selected Projects">
          <ul className="list-disc pl-5">
            {projects.map((p) => (
              <li key={p.title} className="break-inside-avoid">
                <strong>{p.title}</strong> — {p.subtitle}: {p.features.join(", ")}.{" "}
                <span className="text-neutral-600">({p.stack.join(", ")})</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Education">
          {education.map((e) => (
            <p key={e.degree} className="flex flex-wrap justify-between gap-x-3">
              <span>
                <strong>{e.degree}</strong> — {e.school} · {e.note}
              </span>
              <span className="text-neutral-600">{e.period}</span>
            </p>
          ))}
        </Block>

        <Block title="Research">
          <p className="break-inside-avoid">
            <strong>{research.title}</strong> — submitted to the {research.venue}. Supervisor:{" "}
            {research.supervisor}.
          </p>
          <ul className="list-disc pl-5">
            <li>Studied YOLOv8n (3.14M parameters) on VisDrone across 21 degradation conditions (blur, noise, low light).</li>
            <li>Training on degraded images improved robustness on seen degradations by 2.8 points.</li>
            <li>Paired clean and degraded views improved tiny-object recall by about 1 point at no inference cost.</li>
            <li>{research.review}</li>
          </ul>
        </Block>

        <Block title="Certifications">
          <ul className="list-disc pl-5">
            {certifications.slice(0, 4).map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Block>
      </main>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-3.5">
      <h2 className="mb-1.5 break-after-avoid border-b border-neutral-300 pb-0.5 text-[10.5pt] font-bold uppercase tracking-wider text-neutral-950">
        {title}
      </h2>
      {children}
    </section>
  );
}
