"use client";

import { motion } from "framer-motion";
import { BookOpen, CalendarDays, GraduationCap } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { fadeUp, SectionHeader, staggerContainer } from "./SectionHeader";
import { SkillCard } from "./SkillCard";

const tones = [
  "tone-accent",
  "tone-blue",
  "tone-violet",
  "tone-accent",
];

export function About() {
  return (
    <section id="about" className="section-padding section-alt">
      <div className="page-container">
        <SectionHeader title="About" />
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div>
            <p className="text-[15px] leading-7 text-muted">
              {portfolio.about}
            </p>
            <article className="education-card panel mt-7 p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="icon-box tone-blue tone-icon">
                  <GraduationCap
                    size={23}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <p className="eyebrow text-muted">Education</p>
              </div>
              <h3 className="education-school mt-5 font-semibold">
                {portfolio.education.school}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                {portfolio.education.degree}
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs text-muted">
                <CalendarDays size={14} aria-hidden="true" />
                {portfolio.education.period}
              </div>
              <div className="mt-5 border-t border-line pt-4">
                <span className="flex items-center gap-2 text-xs font-medium text-blue">
                  <BookOpen size={15} aria-hidden="true" />
                  {portfolio.education.focus}
                </span>
              </div>
            </article>
          </div>
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold tracking-tight">
                Technical skills
              </h3>
            </div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="grid gap-3"
            >
              {portfolio.skillGroups.map((group, index) => (
                <SkillCard key={group.title} group={group} index={index} />
              ))}
            </motion.div>
          </div>
        </div>
        <div className="mb-6 mt-14 flex items-center justify-between">
          <h3 className="text-lg font-semibold tracking-tight">Expertise</h3>
        </div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-x-7 sm:grid-cols-2 lg:grid-cols-4"
        >
          {portfolio.highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                variants={fadeUp}
                className={`expertise-card ${tones[index]}`}
              >
                <span className="icon-box tone-icon">
                  <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <h4 className="text-sm font-semibold">{item.title}</h4>
                  <p className="mt-2 text-[13px] leading-6 text-muted">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
