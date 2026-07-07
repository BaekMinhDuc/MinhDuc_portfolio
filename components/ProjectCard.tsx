"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Layers3, Target, UserRoundCheck } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { GitHubIcon } from "./icons";
import { ProjectVisual } from "./ProjectVisual";
import { fadeUp } from "./SectionHeader";

type ProjectCardProps = {
  project: Project;
  index: number;
  onOpen: () => void;
};

export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const tags = project.highlights ?? [...(project.technical ?? []), ...(project.tools ?? [])];

  return (
    <motion.article
      variants={fadeUp}
      className="group flex h-full flex-col rounded-xl border border-line bg-surface p-5 shadow-sm transition hover:-translate-y-1 hover:border-accent/60 hover:shadow-2xl hover:shadow-accent/10 sm:p-6"
    >
      <ProjectVisual project={project} index={index} />

      <div className="mt-5 flex items-start justify-between gap-4">
        <span className="font-mono text-sm font-semibold text-accent-strong">
          / {String(index + 1).padStart(2, "0")}
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-xs font-medium text-ink-muted">
          <Calendar size={13} aria-hidden="true" />
          {project.period}
        </span>
      </div>

      <div className="flex-1">
        <h3 className="mt-3 font-display text-xl font-semibold leading-snug tracking-tight text-ink">
          {project.title}
        </h3>
        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs font-semibold uppercase tracking-wide text-accent-strong">
          {project.role ? <span>{project.role}</span> : null}
          {project.event ? <span className="text-ink-muted">{project.event}</span> : null}
        </div>
        <p className="mt-4 text-sm leading-7 text-ink-muted">{project.description}</p>

        <div className="mt-5 grid gap-3">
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

        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-surface-2 px-3 py-1.5 font-mono text-xs font-medium text-ink-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Open case study: ${project.title}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-accent-strong transition hover:text-ink"
        >
          View case study
          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </button>
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open GitHub repository for ${project.title}`}
            className="grid size-9 place-items-center rounded-full border border-line text-ink-muted transition hover:border-accent hover:text-accent-strong"
          >
            <GitHubIcon size={16} />
          </a>
        ) : null}
      </div>
    </motion.article>
  );
}
