"use client";

import { motion } from "framer-motion";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      {eyebrow ? (
        <motion.p
          variants={fadeUp}
          className="font-mono text-xs font-medium uppercase tracking-[0.3em] text-accent-strong"
        >
          {`// ${eyebrow}`}
        </motion.p>
      ) : null}
      <motion.h2
        variants={fadeUp}
        className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl"
      >
        {title}
      </motion.h2>
      <motion.div
        variants={fadeUp}
        className={`mt-5 h-px w-14 bg-accent ${isCenter ? "mx-auto" : ""}`}
        aria-hidden="true"
      />
      {description ? (
        <motion.p
          variants={fadeUp}
          className="mt-5 text-base leading-8 text-ink-muted sm:text-lg"
        >
          {description}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
