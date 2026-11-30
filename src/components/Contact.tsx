"use client";

import { Check, Copy, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";
import { LinkedInIcon } from "./Icons";
import { Section } from "./Section";

// Optional: set this in .env.local / Vercel to deliver messages without opening an email app.
// Get a free key at https://web3forms.com
const formKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Status = "idle" | "sending" | "sent" | "opened" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const message = String(data.get("message")).trim();

    if (!formKey) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("opened");
      return;
    }

    setStatus("sending");
    try {
      data.append("access_key", formKey);
      data.append("subject", `Portfolio enquiry from ${name}`);
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  const digits = profile.phone.replace(/\D/g, "");
  const field =
    "w-full rounded-xl border border-line bg-surface-2 px-4 py-3 text-base outline-none transition-colors placeholder:text-muted/70 focus:border-brand";

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's work together"
      intro="Hiring for a MERN or frontend role, or want to talk about a project or research? Send me a message."
    >
      <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal className="card flex flex-col gap-3 p-6 sm:p-7">
          <ContactRow icon={<Mail size={19} />} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
          <ContactRow icon={<LinkedInIcon size={19} />} label="LinkedIn" value="Connect with me" href={profile.linkedin} />
          {profile.showPhone && (
            <>
              <ContactRow icon={<Phone size={19} />} label="Phone" value={profile.phone} href={`tel:+${digits}`} />
              <ContactRow icon={<MessageCircle size={19} />} label="WhatsApp" value="Message me" href={`https://wa.me/${digits}`} />
            </>
          )}
          <button type="button" onClick={copyEmail} className="btn btn-ghost mt-auto">
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span aria-live="polite">{copied ? "Email copied" : "Copy email address"}</span>
          </button>
        </div>

        <form data-reveal onSubmit={onSubmit} className="card grid gap-4 p-6 sm:grid-cols-2 sm:p-7">
          <label className="grid gap-1.5 text-sm font-medium">
            Your name
            <input name="name" required maxLength={80} autoComplete="name" placeholder="Jane Doe" className={field} />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            Your email
            <input name="email" type="email" required maxLength={120} autoComplete="email" placeholder="jane@company.com" className={field} />
          </label>
          <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
            Message
            <textarea name="message" required minLength={10} maxLength={2000} rows={6} placeholder="Tell me about the role or project…" className={`${field} resize-y`} />
          </label>
          {/* Honeypot for spam bots */}
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button type="submit" disabled={status === "sending"} className="btn btn-primary disabled:opacity-60">
              <Send size={16} /> {status === "sending" ? "Sending…" : "Send message"}
            </button>
            <p role="status" className="text-sm text-muted">
              {status === "sent" && "Thank you! Your message has been sent."}
              {status === "opened" && `Your email app should open with the message ready. If not, write to ${profile.email}.`}
              {status === "error" && `Sending failed. Please email me at ${profile.email}.`}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
}

function ContactRow({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href: string }) {
  return (
    <a
      href={href}
      {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
      className="flex items-center gap-4 rounded-xl border border-transparent p-2 transition-colors hover:border-line hover:bg-surface-2"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface-2 text-brand">{icon}</span>
      <span className="min-w-0">
        <span className="block text-xs text-muted">{label}</span>
        <span className="block break-all text-sm font-semibold">{value}</span>
      </span>
    </a>
  );
}
