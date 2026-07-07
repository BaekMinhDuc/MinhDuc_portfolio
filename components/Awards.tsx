"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { CertificateShowcase } from "./CertificateShowcase";
import { fadeUp, SectionHeader, staggerContainer } from "./SectionHeader";

export function Awards() {
  return (
    <section id="awards" className="section-padding border-t border-line bg-surface/40">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 — Awards"
          title="Awards & Certifications"
          description="Awards and certificates showing applied AI momentum across international AI applications, embedded systems, and student research conferences."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid gap-5 lg:grid-cols-3"
        >
          {portfolio.awards.map((award) => {
            const Icon = award.icon;

            return (
              <motion.article
                key={award.title}
                variants={fadeUp}
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                className="flex h-full flex-col rounded-xl border border-line bg-surface p-6 shadow-sm"
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent-strong">
                    <Icon size={23} aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-accent/10 px-3 py-1 font-mono text-xs font-semibold text-accent-strong">
                    {award.date}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                  {award.title}
                </h3>
                <p className="mt-2 font-semibold text-accent-strong">{award.achievement}</p>
                {award.project ? (
                  <p className="mt-3 text-sm font-semibold text-ink">Project: {award.project}</p>
                ) : null}
                {award.description ? (
                  <p className="mt-3 text-sm leading-7 text-ink-muted">{award.description}</p>
                ) : null}
              </motion.article>
            );
          })}
        </motion.div>

        <CertificateShowcase certificates={portfolio.featuredCertificates} />
      </div>
    </section>
  );
}
