"use client";

import { motion } from "framer-motion";
import type { SkillGroup } from "@/data/portfolio";
import { fadeUp } from "./SectionHeader";

type SkillCardProps = {
  group: SkillGroup;
};

export function SkillCard({ group }: SkillCardProps) {
  const Icon = group.icon;

  return (
    <motion.article
      variants={fadeUp}
      className="rounded-xl border border-line bg-surface p-6 shadow-sm transition hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl hover:shadow-accent/10"
    >
      <div className="mb-5 flex items-center gap-3">
        <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent-strong">
          <Icon size={21} aria-hidden="true" />
        </div>
        <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
          {group.title}
        </h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-line bg-surface-2/60 px-3 py-1.5 font-mono text-sm font-medium text-ink-muted transition hover:border-accent/60 hover:bg-accent/10 hover:text-accent-strong"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
