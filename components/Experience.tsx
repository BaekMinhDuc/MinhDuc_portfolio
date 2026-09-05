"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeader, staggerContainer } from "./SectionHeader";
import { TimelineItem } from "./TimelineItem";

export function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="page-container">
        <SectionHeader number="02" title="Experience" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="relative"
        >
          <div className="timeline-line" aria-hidden="true" />
          {portfolio.experience.map((item, index) => (
            <TimelineItem
              key={`${item.company}-${item.role}`}
              item={item}
              index={index}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
