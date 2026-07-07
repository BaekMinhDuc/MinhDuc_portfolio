"use client";

import { FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { fadeUp, SectionHeader, staggerContainer } from "./SectionHeader";

const contactIcons: Record<string, React.ReactNode> = {
  Email: <Mail size={21} aria-hidden="true" />,
  GitHub: <GitHubIcon size={20} />,
  LinkedIn: <LinkedInIcon size={20} />,
};

export function Contact() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const email = String(formData.get("email") ?? "");
    const message = String(formData.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio contact from ${name || "visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\n${message}`,
    );

    window.location.href = `mailto:${portfolio.personal.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="section-padding border-t border-line">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 — Contact"
          title="Contact & Collaboration"
          description="Open to AI Engineer roles, research collaborations, and graduate research opportunities in Computer Vision, Speech AI, and Edge AI."
          align="center"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid content-start gap-4"
          >
            {portfolio.contacts.map((contact) => (
              <motion.a
                key={contact.label}
                variants={fadeUp}
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={contact.href.startsWith("http") ? "noreferrer" : undefined}
                className="group flex items-center gap-4 rounded-xl border border-line bg-surface p-5 shadow-sm transition hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl hover:shadow-accent/10"
              >
                <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent-strong">
                  {contactIcons[contact.label] ?? <Mail size={21} aria-hidden="true" />}
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {contact.label}
                  </p>
                  <p className="mt-1 break-words text-sm font-semibold text-ink group-hover:text-accent-strong">
                    {contact.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            onSubmit={handleSubmit}
            className="rounded-xl border border-line bg-surface p-6 shadow-sm sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-ink">
                Name
                <input
                  name="name"
                  required
                  autoComplete="name"
                  className="h-12 rounded-lg border border-line bg-canvas px-4 text-sm font-medium text-ink outline-none transition placeholder:text-ink-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/10"
                  placeholder="Your name"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-ink">
                Phone
                <input
                  name="phone"
                  autoComplete="tel"
                  className="h-12 rounded-lg border border-line bg-canvas px-4 text-sm font-medium text-ink outline-none transition placeholder:text-ink-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/10"
                  placeholder="Your phone"
                />
              </label>
            </div>
            <label className="mt-5 grid gap-2 text-sm font-semibold text-ink">
              Email
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                className="h-12 rounded-lg border border-line bg-canvas px-4 text-sm font-medium text-ink outline-none transition placeholder:text-ink-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/10"
                placeholder="you@example.com"
              />
            </label>
            <label className="mt-5 grid gap-2 text-sm font-semibold text-ink">
              Message
              <textarea
                name="message"
                required
                rows={7}
                className="resize-none rounded-lg border border-line bg-canvas px-4 py-3 text-sm font-medium text-ink outline-none transition placeholder:text-ink-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/10"
                placeholder="Tell me about the opportunity or collaboration."
              />
            </label>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-canvas shadow-lg shadow-ink/10 transition hover:-translate-y-0.5 hover:bg-accent-strong"
              >
                Send Message
                <Send size={17} aria-hidden="true" />
              </button>
              <p className="font-mono text-xs text-ink-muted">
                Opens your email app with the message pre-filled.
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
