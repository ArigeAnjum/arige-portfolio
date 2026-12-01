import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import { profile, stats } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { RoleRotator } from "./RoleRotator";

export function Hero() {
  const socials = [
    { href: profile.linkedin, label: "LinkedIn", icon: <LinkedInIcon /> },
    ...(profile.github ? [{ href: profile.github, label: "GitHub", icon: <GitHubIcon /> }] : []),
    { href: `mailto:${profile.email}`, label: "Email", icon: <Mail size={18} /> },
  ];

  return (
    <div className="relative isolate">
      <div className="aurora" aria-hidden />
      <div className="grid-bg" aria-hidden />

      <div className="container-page grid items-center gap-12 pb-12 pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:pt-24">
        <div className="rise">
          {profile.openToWork && (
            <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-semibold">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-70" />
                <span className="relative size-2 rounded-full bg-emerald-500" />
              </span>
              Open to opportunities
            </p>
          )}

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
            <span className="block">Hi, I&apos;m</span>
            <span className="block">{profile.name}.</span>
            <span className="mt-2 block min-h-[1.25em] text-3xl sm:text-5xl">
              <RoleRotator roles={profile.roles} />
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            I build fast, responsive and accessible web applications with{" "}
            <strong className="font-semibold text-fg">the MERN stack, Next.js and TypeScript</strong>, backed by a
            growing research focus in AI and computer vision.
          </p>

          <p className="mt-4 flex items-center gap-2 text-sm text-muted">
            <MapPin size={15} /> {profile.location}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">
              View my work <ArrowRight size={16} />
            </a>
            <a href={profile.resumeFile} download className="btn btn-ghost">
              <Download size={16} /> Download CV
            </a>
            <div className="flex gap-2 sm:ml-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  title={s.label}
                  {...(s.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                  className="grid size-11 place-items-center rounded-full border border-line bg-surface transition hover:-translate-y-0.5 hover:border-brand"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="rise [animation-delay:150ms]">
          {profile.photo ? (
            <Image
              src={profile.photo}
              alt={profile.name}
              width={520}
              height={520}
              priority
              className="mx-auto aspect-square w-full max-w-sm rounded-[2rem] border border-line object-cover shadow-2xl"
            />
          ) : (
            <CodeCard />
          )}
        </div>
      </div>

      <div className="container-page">
        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} data-reveal className="card flex flex-col-reverse justify-end p-5">
              <dt className="mt-1 text-sm leading-snug text-muted">{s.label}</dt>
              <dd className="font-display text-3xl font-bold text-gradient sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function CodeCard() {
  const key = "text-brand";
  const str = "text-brand-2";
  return (
    <div
      aria-hidden
      className="overflow-hidden rounded-2xl border border-line bg-surface/85 shadow-2xl shadow-brand/10 backdrop-blur"
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-3 rounded-full bg-red-400" />
        <span className="size-3 rounded-full bg-amber-400" />
        <span className="size-3 rounded-full bg-emerald-400" />
        <span className="ml-3 font-mono text-xs text-muted">developer.ts</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[0.72rem] leading-7 sm:text-[0.82rem]">
        <code>
          <span className={key}>const</span> developer = {"{"}
          {"\n"}  name: <span className={str}>&quot;{profile.name}&quot;</span>,
          {"\n"}  role: <span className={str}>&quot;Software Engineer&quot;</span>,
          {"\n"}  stack: [<span className={str}>&quot;React&quot;</span>,{" "}
          <span className={str}>&quot;Next.js&quot;</span>,
          {"\n"}          <span className={str}>&quot;Node.js&quot;</span>,{" "}
          <span className={str}>&quot;Express&quot;</span>,
          {"\n"}          <span className={str}>&quot;MongoDB&quot;</span>,{" "}
          <span className={str}>&quot;TypeScript&quot;</span>],
          {"\n"}  teaching: <span className={str}>&quot;FAST Islamabad&quot;</span>,
          {"\n"}  studying: <span className={str}>&quot;MS Artificial Intelligence&quot;</span>,
          {"\n"}  research: <span className={str}>&quot;Tiny object detection&quot;</span>,
          {"\n"}
          {"}"};
        </code>
      </pre>
    </div>
  );
}
