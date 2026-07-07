import { Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-ink">
            Ngo Pham Minh Duc <span className="font-mono text-ink-muted">· BaekMinhDuc</span>
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            AI Engineer | AI Researcher | Computer Vision | Speech AI
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={`mailto:${portfolio.personal.email}`}
            aria-label="Email Ngo Pham Minh Duc"
            className="grid size-10 place-items-center rounded-full border border-line text-ink-muted transition hover:border-accent hover:text-accent-strong"
          >
            <Mail size={18} aria-hidden="true" />
          </a>
          <a
            href={portfolio.personal.github}
            target="_blank"
            rel="noreferrer"
            aria-label="Open GitHub profile"
            className="grid size-10 place-items-center rounded-full border border-line text-ink-muted transition hover:border-accent hover:text-accent-strong"
          >
            <GitHubIcon size={18} />
          </a>
          <a
            href={portfolio.personal.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="Open LinkedIn profile"
            className="grid size-10 place-items-center rounded-full border border-line text-ink-muted transition hover:border-accent hover:text-accent-strong"
          >
            <LinkedInIcon size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
