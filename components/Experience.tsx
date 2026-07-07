"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeader, staggerContainer } from "./SectionHeader";
import { TimelineItem } from "./TimelineItem";

export function Experience() {
  return (
    <section id="experience" className="section-padding border-t border-line bg-surface/40">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 — Experience"
          title="AI Work & Research Experience"
          description="A timeline of AI internships and research roles focused on practical computer vision, surveillance intelligence, optimization, and AIoT prototypes."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative mx-auto mt-14 grid max-w-3xl gap-10"
        >
          <div
            className="absolute bottom-2 left-[5px] top-2 w-px bg-line"
            aria-hidden="true"
          />
          {portfolio.experience.map((item, index) => (
            <TimelineItem key={`${item.company}-${item.role}`} item={item} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
