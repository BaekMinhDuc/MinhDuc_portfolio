"use client";

import { motion } from "framer-motion";
import type { SkillGroup } from "@/data/portfolio";
import { fadeUp } from "./SectionHeader";

const tones = ["tone-blue", "tone-violet", "tone-accent"];

export function SkillCard({
  group,
  index,
}: {
  group: SkillGroup;
  index: number;
}) {
  const Icon = group.icon;
  return (
    <motion.article
      variants={fadeUp}
      className={`panel flex gap-4 p-5 ${tones[index % tones.length]}`}
    >
      <span className="icon-box tone-icon">
        <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <h4 className="mb-3 text-sm font-semibold">{group.title}</h4>
        <div className="flex flex-wrap gap-1.5">
          {group.skills.map((skill) => (
            <span key={skill} className="tag">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
