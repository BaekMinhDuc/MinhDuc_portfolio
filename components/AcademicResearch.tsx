"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { fadeUp, SectionHeader, staggerContainer } from "./SectionHeader";

export function AcademicResearch() {
  return (
    <section id="research" className="section-padding border-t border-line">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 — Research"
          title="Conference Research"
          description="Academic research projects from HUST student research conferences, built around multi-camera monitoring, Vietnamese speech AI, and CPU-only face detection."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid gap-5 lg:grid-cols-3"
        >
          {portfolio.research.map((item) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                variants={fadeUp}
                className="flex h-full flex-col rounded-xl border border-line bg-surface p-6 shadow-sm transition hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl hover:shadow-accent/10"
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent-strong">
                    <Icon size={23} aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-surface-2 px-3 py-1 text-right font-mono text-[11px] font-medium leading-5 text-ink-muted">
                    {item.focus}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-ink-muted">{item.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line px-3 py-1.5 font-mono text-xs font-medium text-ink-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
