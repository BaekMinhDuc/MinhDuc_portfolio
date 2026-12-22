"use client";

import { motion } from "framer-motion";
import { ChartNoAxesCombined, Cpu, Target, UserRoundCheck } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { fadeUp } from "./SectionHeader";

export function ProjectCard({ project }: { project: Project }) {
  const ProjectIcon = project.icon ?? Cpu;
  const tags = project.highlights ?? [
    ...(project.technical ?? []),
    ...(project.tools ?? []),
  ];
  const details = [
    {
      label: "Problem",
      value: project.problem,
      icon: Target,
      tone: "tone-blue",
    },
    {
      label: "Contribution",
      value: project.contribution,
      icon: UserRoundCheck,
      tone: "tone-violet",
    },
    {
      label: "Result",
      value: project.result,
      icon: ChartNoAxesCombined,
      tone: "tone-accent",
    },
  ];
  return (
    <motion.article variants={fadeUp} className="panel p-6 sm:p-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <span className="icon-box">
          <ProjectIcon size={23} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <span className="font-mono text-xs text-muted">{project.period}</span>
      </div>
      <h3 className="text-2xl font-semibold leading-tight tracking-tight">
        {project.title}
      </h3>
      {(project.role || project.event) && (
        <p className="mt-3 text-xs font-medium text-accent">
          {[project.role, project.event].filter(Boolean).join(" · ")}
        </p>
      )}
      <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
        {project.description}
      </p>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-7 grid gap-6 border-t border-line pt-6 md:grid-cols-3">
        {details
          .filter((detail) => detail.value)
          .map(({ label, value, icon: Icon, tone }) => (
            <div key={label} className={tone}>
              <div className="mb-3 flex items-center gap-2">
                <span className="icon-box tone-icon size-8 rounded-lg">
                  <Icon size={16} aria-hidden="true" />
                </span>
                <h4 className="text-xs font-semibold">{label}</h4>
              </div>
              <p className="text-[13px] leading-6 text-muted">{value}</p>
            </div>
          ))}
      </div>
    </motion.article>
  );
}
