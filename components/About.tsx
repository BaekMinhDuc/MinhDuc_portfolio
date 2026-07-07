"use client";

import { motion } from "framer-motion";
import { BookOpen, GraduationCap } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { fadeUp, SectionHeader, staggerContainer } from "./SectionHeader";
import { SkillCard } from "./SkillCard";

export function About() {
  return (
    <section id="about" className="section-padding border-t border-line">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 — About"
          title="Education, Skills & Applied AI"
          description={portfolio.about}
          align="center"
        />

        <div className="mx-auto mt-12 grid max-w-6xl gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="rounded-xl border border-line bg-surface p-7 shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="grid size-13 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent-strong">
                <GraduationCap size={25} aria-hidden="true" />
              </div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
                Education
              </p>
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold leading-tight tracking-tight text-ink">
              {portfolio.education.school}
            </h3>
            <p className="mt-3 text-base font-semibold leading-7 text-ink">
              {portfolio.education.degree}
            </p>
            <div className="mt-6 grid gap-3 font-mono text-sm text-ink-muted sm:grid-cols-2">
              <p className="rounded-lg bg-surface-2/70 p-4">{portfolio.education.period}</p>
              <p className="rounded-lg bg-surface-2/70 p-4">{portfolio.education.cpa}</p>
            </div>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-semibold text-accent-strong">
              <BookOpen size={16} aria-hidden="true" />
              {portfolio.education.focus}
            </p>
          </motion.article>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid gap-5"
          >
            {portfolio.skillGroups.map((group) => (
              <SkillCard key={group.title} group={group} />
            ))}
          </motion.div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {portfolio.highlights.map((item) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                variants={fadeUp}
                className="rounded-xl border border-line bg-surface p-6 shadow-sm transition hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl hover:shadow-accent/10"
              >
                <div className="mb-5 grid size-12 place-items-center rounded-lg bg-accent/10 text-accent-strong">
                  <Icon size={23} aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-ink-muted">{item.description}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
