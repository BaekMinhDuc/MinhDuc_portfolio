"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BriefcaseBusiness, FlaskConical } from "lucide-react";
import type { TimelineEntry } from "@/data/portfolio";
import { fadeUp } from "./SectionHeader";

export function TimelineItem({
  item,
  index,
}: {
  item: TimelineEntry;
  index: number;
}) {
  const Icon = item.type === "Research" ? FlaskConical : BriefcaseBusiness;
  return (
    <motion.article variants={fadeUp} className="timeline-item">
      <div className="pt-1">
        <p className="font-mono text-xs text-muted">{item.period}</p>
        {item.period.includes("Present") && (
          <span className="mt-3 inline-flex items-center gap-2 text-[11px] text-accent">
            <span className="status-dot" />
            Current position
          </span>
        )}
      </div>
      <div
        className={`panel p-6 sm:p-7 ${index === 1 ? "tone-violet" : "tone-accent"}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="icon-box tone-icon">
              <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <h3 className="text-xl font-semibold tracking-tight">
              {item.role}
            </h3>
          </div>
          <span className="pill">{item.type}</span>
        </div>
        <p className="mt-4 text-sm font-medium leading-6 text-muted">
          {item.company}
        </p>
        <ul className="mt-5 grid gap-3 border-t border-line pt-5">
          {item.description.map((detail) => (
            <li
              key={detail}
              className="flex gap-3 text-sm leading-7 text-muted"
            >
              <ArrowUpRight
                size={14}
                className="mt-1.5 text-accent"
                aria-hidden="true"
              />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
