import Link from "next/link";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="container-page flex flex-col items-center justify-between gap-3 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js, TypeScript &amp; Tailwind CSS.
        </p>
        <nav aria-label="Footer" className="flex gap-5">
          <Link href="/resume" className="hover:text-fg">
            Online resume
          </Link>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-fg">
            Email
          </a>
        </nav>
      </div>
    </footer>
  );
}
