"use client";

import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import type { TimelineEntry } from "@/data/portfolio";
import { fadeUp } from "./SectionHeader";

type TimelineItemProps = {
  item: TimelineEntry;
  index: number;
};

export function TimelineItem({ item, index }: TimelineItemProps) {
  return (
    <motion.article variants={fadeUp} className="relative pl-9 sm:pl-12">
      <div
        className="absolute left-0 top-1.5 size-3 rounded-full border-2 border-accent bg-surface shadow-[0_0_0_6px] shadow-accent/15"
        aria-hidden="true"
      />
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wide text-ink-muted shadow-sm">
          <CalendarDays size={14} aria-hidden="true" />
          {item.period}
        </span>
        <span className="font-mono text-sm text-accent-strong">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="rounded-xl border border-line bg-surface p-6 shadow-sm transition hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl hover:shadow-accent/10">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
            {item.role}
          </h3>
          <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent-strong">
            {item.type}
          </span>
        </div>
        <p className="mt-2 text-sm font-semibold text-ink-muted">{item.company}</p>
        <ul className="mt-5 space-y-3 text-sm leading-7 text-ink-muted">
          {item.description.map((detail) => (
            <li key={detail} className="flex gap-3">
              <span className="mt-3 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
