"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { SectionHeader, staggerContainer } from "./SectionHeader";

export function Projects() {
  return (
    <section id="projects" className="section-padding section-alt">
      <div className="page-container">
        <SectionHeader number="03" title="Projects" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-7"
        >
          {portfolio.projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
