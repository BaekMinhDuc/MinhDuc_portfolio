"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolio } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [activeId, setActiveId] = useState("home");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const sections = portfolio.nav
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) {
      return;
    }

    let frameId: number | null = null;

    const updateActiveSection = () => {
      const navOffset = 112;
      const scrollPosition = window.scrollY + navOffset;
      const viewportBottom = window.scrollY + window.innerHeight;
      const pageBottom = document.documentElement.scrollHeight - 2;

      if (viewportBottom >= pageBottom) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      let currentId = sections[0].id;

      for (const section of sections) {
        if (section.offsetTop <= scrollPosition) {
          currentId = section.id;
        } else {
          break;
        }
      }

      setActiveId(currentId);
    };

    const requestUpdate = () => {
      if (frameId !== null) {
        return;
      }

      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("hashchange", requestUpdate);

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }

      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("hashchange", requestUpdate);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-canvas/80 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <a
          href="#home"
          aria-label="Ngo Pham Minh Duc home"
          onClick={() => setActiveId("home")}
          className="group flex items-center gap-3"
        >
          <span className="grid size-11 place-items-center rounded-lg border border-accent/40 bg-surface font-mono text-sm font-bold text-accent-strong shadow-sm">
            ND
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-sm font-semibold text-ink">
              Ngo Pham Minh Duc
            </span>
            <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              AI / Edge AI
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {portfolio.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setActiveId(item.id)}
              className={`rounded-full px-3 py-2 text-sm font-semibold transition ${
                activeId === item.id
                  ? "bg-accent/10 text-accent-strong"
                  : "text-ink-muted hover:bg-surface-2 hover:text-ink"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={portfolio.personal.cv}
            download
            aria-label="Download Ngo Pham Minh Duc CV"
            className="hidden items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-canvas shadow-sm transition hover:bg-accent-strong md:inline-flex"
          >
            <Download size={16} aria-hidden="true" />
            Resume
          </a>
          <ThemeToggle />
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            title={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((current) => !current)}
            className="grid size-10 place-items-center rounded-full border border-line bg-surface/80 text-ink-muted shadow-sm backdrop-blur transition hover:border-accent hover:text-accent-strong lg:hidden"
          >
            {isOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="border-t border-line bg-canvas px-5 py-4 shadow-xl lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl gap-2">
              {portfolio.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveId(item.id);
                    setIsOpen(false);
                  }}
                  className={`rounded-lg px-4 py-3 text-sm font-semibold transition ${
                    activeId === item.id
                      ? "bg-accent/10 text-accent-strong"
                      : "text-ink-muted hover:bg-surface-2 hover:text-ink"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={portfolio.personal.cv}
                download
                onClick={() => setIsOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 text-sm font-semibold text-canvas transition hover:bg-accent-strong"
              >
                <Download size={16} aria-hidden="true" />
                Download CV
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
