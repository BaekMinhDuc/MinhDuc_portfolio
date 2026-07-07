"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { portfolio } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { SectionHeader, staggerContainer } from "./SectionHeader";

export function Projects() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const openProject = openIndex !== null ? portfolio.projects[openIndex] : null;

  return (
    <section id="projects" className="section-padding border-t border-line bg-surface/40">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 — Projects"
          title="Technical AI Projects"
          description="Technical project work focused on object detection, face recognition, model compression, and edge AI deployment for real-time multi-camera systems."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid gap-5 lg:grid-cols-2"
        >
          {portfolio.projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              onOpen={() => setOpenIndex(index)}
            />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {openProject !== null && openIndex !== null ? (
          <ProjectModal
            project={openProject}
            index={openIndex}
            onClose={() => setOpenIndex(null)}
          />
        ) : null}
      </AnimatePresence>
    </section>
  );
}
