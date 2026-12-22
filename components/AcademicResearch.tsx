"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { fadeUp, SectionHeader, staggerContainer } from "./SectionHeader";

const tones = ["tone-blue", "tone-violet", "tone-accent"];

export function AcademicResearch() {
  return (
    <section id="research" className="section-padding">
      <div className="page-container">
        <SectionHeader title="Research" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-5 lg:grid-cols-3"
        >
          {portfolio.research.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                variants={fadeUp}
                className={`research-card ${tones[index % tones.length]}`}
              >
                <div className="flex items-center gap-3 px-6 pt-6">
                  <span className="icon-box tone-icon">
                    <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-[var(--tone)]">
                    {item.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] leading-5 text-muted">
                    {item.focus}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight">
                    {item.title}
                  </h3>
                  {item.badge && (
                    <span className="pill mt-3 w-fit">
                      <GraduationCap size={13} aria-hidden="true" />
                      {item.badge}
                    </span>
                  )}
                  <p className="mb-5 mt-4 text-[13px] leading-6 text-muted">
                    {item.description}
                  </p>
                  <div className="mt-auto border-t border-line pt-5">
                    <p className="text-xl font-semibold tracking-tight text-[var(--tone)]">
                      {item.metric}
                    </p>
                    <p className="mt-1 text-[11px] text-muted">
                      {item.metricLabel}
                    </p>
                    <div className="mt-5 flex flex-wrap content-start gap-1.5 lg:min-h-[4.25rem]">
                      {item.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
