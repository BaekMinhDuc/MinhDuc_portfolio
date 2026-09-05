"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { portfolio } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [activeId, setActiveId] = useState("home");
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = portfolio.nav
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);
    let frameId = 0;
    const updateActiveSection = () => {
      const position = window.scrollY + 130;
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const current = atBottom
        ? sections.at(-1)
        : sections.findLast((section) => section.offsetTop <= position);
      if (current) setActiveId(current.id);
    };
    const onScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updateActiveSection);
    };
    const onResize = () => {
      onScroll();
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    frameId = requestAnimationFrame(updateActiveSection);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      )
        setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isOpen]);

  function selectSection(id: string) {
    setActiveId(id);
    setIsOpen(false);
  }

  return (
    <header
      ref={headerRef}
      className="site-header fixed inset-x-0 top-0 z-50 border-b border-line"
    >
      <nav
        className="page-container flex h-20 items-center justify-between gap-5"
        aria-label="Primary navigation"
      >
        <a
          href="#home"
          aria-label="Ngo Pham Minh Duc home"
          onClick={() => selectSection("home")}
          className="flex shrink-0 items-center gap-3"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-accent text-lg font-semibold tracking-[-.08em] text-accent-contrast">
            md.
          </span>
          <span className="hidden text-[13px] font-semibold sm:block lg:hidden xl:block">
            Minh Duc
          </span>
        </a>
        <div className="hidden items-center gap-0.5 lg:flex">
          {portfolio.nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => selectSection(item.id)}
              aria-current={activeId === item.id ? "location" : undefined}
              className="nav-link"
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <a
            href={portfolio.personal.cv}
            download
            className="button-secondary hidden min-h-10 px-3.5 py-2 text-xs sm:inline-flex"
          >
            <Download size={14} aria-hidden="true" />
            Resume
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((open) => !open)}
            className="icon-button lg:hidden"
          >
            {isOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-line bg-surface lg:hidden"
          >
            <div className="page-container grid max-h-[calc(100dvh-5rem)] gap-1 overflow-y-auto py-4">
              {portfolio.nav.map((item, index) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => selectSection(item.id)}
                  aria-current={activeId === item.id ? "location" : undefined}
                  className="nav-link flex items-center justify-between px-4 py-3"
                >
                  <span>
                    <span className="mr-4 font-mono text-[10px] opacity-60">
                      0{index}
                    </span>
                    {item.label}
                  </span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ))}
              <a
                href={portfolio.personal.cv}
                download
                onClick={() => setIsOpen(false)}
                className="button-primary mt-3"
              >
                <Download size={16} aria-hidden="true" />
                Download CV
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
