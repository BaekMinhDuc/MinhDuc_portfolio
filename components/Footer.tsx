import { ArrowUp } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SocialIcon } from "./SocialIcon";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface-soft py-7">
      <div className="page-container flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-base font-semibold tracking-[-.08em] text-accent">
            md.
          </span>
          <div>
            <p className="text-xs font-semibold">{portfolio.personal.name}</p>
            <p className="mt-1 text-[11px] text-muted">
              AI Engineer & AI Researcher
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {portfolio.contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith("http") ? "_blank" : undefined}
              rel={contact.href.startsWith("http") ? "noreferrer" : undefined}
              aria-label={
                contact.label === "Email"
                  ? "Email Minh Duc"
                  : `Open ${contact.label} profile`
              }
              className="icon-button"
            >
              <SocialIcon name={contact.label} size={16} />
            </a>
          ))}
          <span className="mx-2 h-5 w-px bg-line" aria-hidden="true" />
          <a href="#home" className="icon-button" aria-label="Back to top">
            <ArrowUp size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
