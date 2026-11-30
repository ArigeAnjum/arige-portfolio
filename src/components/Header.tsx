"use client";

import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, profile } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      let current = "";
      for (const { id } of navLinks) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      }
      // The last section may be too short to reach the threshold.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = navLinks[navLinks.length - 1].id;
      }
      setActive(current);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/75 backdrop-blur-xl">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-2.5 font-display font-bold">
          <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-2 text-sm text-on-brand">
            {profile.initials}
          </span>
          <span>{profile.shortName}</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? "true" : undefined}
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                active === link.id ? "bg-surface-2 text-fg" : "text-muted hover:text-fg"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href={profile.resumeFile} download className="btn btn-primary !hidden !py-2.5 sm:!inline-flex">
            <Download size={16} /> Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-line bg-surface lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="container-page grid gap-1 pb-4 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 font-medium text-muted hover:bg-surface-2 hover:text-fg"
            >
              {link.label}
            </a>
          ))}
          <a href={profile.resumeFile} download className="btn btn-primary mt-2 sm:hidden">
            <Download size={16} /> Download resume
          </a>
        </nav>
      )}
    </header>
  );
}
