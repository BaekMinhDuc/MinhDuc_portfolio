"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { SocialIcon } from "./SocialIcon";

export function Contact() {
  const [copyStatus, setCopyStatus] = useState("");
  const [draftOpened, setDraftOpened] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolio.personal.email);
      setCopyStatus("Email address copied.");
    } catch {
      setCopyStatus("Please select and copy the email address above.");
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const subject = encodeURIComponent(
      `Portfolio contact from ${name || "visitor"}`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\n${message}`,
    );
    window.location.href = `mailto:${portfolio.personal.email}?subject=${subject}&body=${body}`;
    setDraftOpened(true);
  }

  return (
    <section id="contact" className="section-padding">
      <div className="page-container">
        <SectionHeader number="06" title="Contact" />
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="mb-6 max-w-md text-sm leading-7 text-muted">
              AI engineering roles, research collaborations, and graduate
              research opportunities.
            </p>
            <div className="grid gap-3">
              {portfolio.contacts.map((contact) => (
                <a
                  key={contact.label}
                  href={contact.href}
                  target={
                    contact.href.startsWith("http") ? "_blank" : undefined
                  }
                  rel={
                    contact.href.startsWith("http") ? "noreferrer" : undefined
                  }
                  className="group flex items-center gap-4 rounded-xl border border-line bg-surface p-4 transition hover:border-accent hover:bg-accent-soft"
                >
                  <span className="icon-box">
                    <SocialIcon name={contact.label} size={20} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] text-muted">{contact.label}</p>
                    <p className="mt-1 break-words text-xs font-medium sm:text-sm">
                      {contact.value}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-muted transition group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={copyEmail}
              className="text-link mt-5"
            >
              {copyStatus === "Email address copied." ? (
                <Check size={14} aria-hidden="true" />
              ) : (
                <Copy size={14} aria-hidden="true" />
              )}
              Copy email address
            </button>
            <p role="status" className="mt-2 min-h-5 text-xs text-muted">
              {copyStatus}
            </p>
          </div>
          <form onSubmit={handleSubmit} className="panel p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <span className="icon-box tone-violet tone-icon">
                <Mail size={21} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-semibold">Send a message</h3>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-xs font-medium">
                Your name
                <input
                  name="name"
                  required
                  autoComplete="name"
                  maxLength={120}
                  className="form-field"
                  placeholder="Your name"
                />
              </label>
              <label className="grid gap-2 text-xs font-medium">
                <span>
                  Phone{" "}
                  <span className="font-normal text-muted">(optional)</span>
                </span>
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={40}
                  className="form-field"
                  placeholder="Your phone number"
                />
              </label>
            </div>
            <label className="mt-5 grid gap-2 text-xs font-medium">
              Email address
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                maxLength={254}
                className="form-field"
                placeholder="you@example.com"
              />
            </label>
            <label className="mt-5 grid gap-2 text-xs font-medium">
              Your message
              <textarea
                name="message"
                required
                rows={5}
                maxLength={3000}
                className="form-field resize-y"
                placeholder="Your message"
              />
            </label>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-[180px] text-[11px] leading-5 text-muted">
                Opens in your email app.
              </p>
              <button type="submit" className="button-primary">
                Open email draft
                <Send size={15} aria-hidden="true" />
              </button>
            </div>
            <p role="status" className="mt-3 text-xs leading-5 text-muted">
              {draftOpened
                ? "Review and send in your email app. If it did not open, copy the email address."
                : ""}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
