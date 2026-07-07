"use client";

import { motion } from "framer-motion";
import { Calendar, Layers3, Target, UserRoundCheck, Wrench, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/portfolio";
import { GitHubIcon } from "./icons";
import { ProjectVisual } from "./ProjectVisual";

type ProjectModalProps = {
  project: Project;
  index: number;
  onClose: () => void;
};

export function ProjectModal({ project, index, onClose }: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] grid place-items-center bg-black/60 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        initial={{ opacity: 0, y: 32, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        onClick={(event) => event.stopPropagation()}
        className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-line bg-surface p-6 shadow-2xl shadow-black/30 outline-none sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.3em] text-accent-strong">
              {`// Case study ${String(index + 1).padStart(2, "0")}`}
            </p>
            <h3
              id="project-modal-title"
              className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
            >
              {project.title}
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 font-mono text-ink-muted">
                <Calendar size={12} aria-hidden="true" />
                {project.period}
              </span>
              {project.role ? (
                <span className="rounded-full bg-accent/10 px-3 py-1 text-accent-strong">
                  {project.role}
                </span>
              ) : null}
              {project.event ? (
                <span className="rounded-full bg-surface-2 px-3 py-1 text-ink-muted">
                  {project.event}
                </span>
              ) : null}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-ink-muted transition hover:border-accent hover:text-accent-strong"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6">
          <ProjectVisual project={project} index={index} large />
        </div>

        <p className="mt-6 text-sm leading-7 text-ink-muted sm:text-base sm:leading-8">
          {project.description}
        </p>

        <div className="mt-6 grid gap-3">
          {project.problem ? (
            <div className="rounded-lg border border-line bg-surface-2/60 p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent-strong">
                <Target size={14} aria-hidden="true" />
                Problem
              </div>
              <p className="mt-2 text-sm leading-6 text-ink">{project.problem}</p>
            </div>
          ) : null}
          {project.contribution ? (
            <div className="rounded-lg border border-line bg-surface-2/60 p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent-strong">
                <UserRoundCheck size={14} aria-hidden="true" />
                My Role
              </div>
              <p className="mt-2 text-sm leading-6 text-ink">{project.contribution}</p>
            </div>
          ) : null}
          {project.result ? (
            <div className="rounded-lg border border-success/30 bg-success/[0.08] p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-success">
                <Layers3 size={14} aria-hidden="true" />
                Result
              </div>
              <p className="mt-2 text-sm font-semibold leading-6 text-ink">{project.result}</p>
            </div>
          ) : null}
        </div>

        {project.technical?.length ? (
          <div className="mt-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Technical focus
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technical.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent-strong"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {project.tools?.length ? (
          <div className="mt-5">
            <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <Wrench size={13} aria-hidden="true" />
              Stack & hardware
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-line px-3 py-1.5 font-mono text-xs text-ink-muted"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-5">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition hover:bg-accent-strong"
            >
              <GitHubIcon size={16} />
              View Repository
            </a>
          ) : (
            <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Source: private / institutional
            </span>
          )}
          <a
            href="#contact"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent-strong"
          >
            Discuss this project
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
