"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { CertificateShowcase } from "./CertificateShowcase";
import { fadeUp, SectionHeader, staggerContainer } from "./SectionHeader";

export function Awards() {
  return (
    <section id="awards" className="section-padding section-alt">
      <div className="page-container">
        <SectionHeader number="05" title="Honors & Awards" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-4 md:grid-cols-2"
        >
          {portfolio.awards.map((award) => {
            const Icon = award.icon;
            return (
              <motion.article
                key={award.title}
                variants={fadeUp}
                className="panel tone-amber p-6 sm:p-7"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="icon-box tone-icon">
                    <Icon size={23} strokeWidth={1.65} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {award.date}
                  </span>
                </div>
                <p className="text-sm font-semibold leading-6 text-amber">
                  {award.achievement}
                </p>
                <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight">
                  {award.title}
                </h3>
                {award.project && (
                  <div className="mt-5 border-t border-line pt-4">
                    <p className="eyebrow text-muted">Project</p>
                    <p className="mt-2 text-xs font-medium leading-6">
                      {award.project}
                    </p>
                  </div>
                )}
              </motion.article>
            );
          })}
        </motion.div>
        <CertificateShowcase certificates={portfolio.featuredCertificates} />
      </div>
    </section>
  );
}
