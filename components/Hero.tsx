"use client";

import { motion } from "framer-motion";
import { Download, Mail, PanelsTopLeft } from "lucide-react";
import Image from "next/image";
import { portfolio } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { fadeUp, staggerContainer } from "./SectionHeader";

const frameCorners = [
  "left-0 top-0 border-l-2 border-t-2",
  "right-0 top-0 border-r-2 border-t-2",
  "bottom-0 left-0 border-b-2 border-l-2",
  "bottom-0 right-0 border-b-2 border-r-2",
];

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden pt-28 sm:pt-32">
      <div className="hero-backdrop absolute inset-0 -z-20" aria-hidden="true" />
      <div className="grid-overlay hero-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-14 px-5 pb-20 text-center sm:px-6 lg:px-8 xl:grid-cols-[1.15fr_0.85fr] xl:text-left">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-3xl xl:mx-0"
        >
          <motion.p
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.2em] text-ink-muted backdrop-blur"
          >
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            Edge AI · Computer Vision · Speech AI
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl"
          >
            {portfolio.personal.headline}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-5 font-display text-lg font-medium text-accent-strong sm:text-2xl"
          >
            {portfolio.personal.roleLine}
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-2xl text-base leading-8 text-ink-muted sm:text-lg xl:mx-0"
          >
            {portfolio.personal.tagline}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 xl:justify-start"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-canvas shadow-lg shadow-ink/10 transition hover:-translate-y-0.5 hover:bg-accent-strong hover:text-canvas"
            >
              <PanelsTopLeft size={17} aria-hidden="true" />
              View Projects
            </a>
            <a
              href={portfolio.personal.cv}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-5 py-3 text-sm font-semibold text-ink shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-accent hover:text-accent-strong"
            >
              <Download size={17} aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-5 py-3 text-sm font-semibold text-ink shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-accent hover:text-accent-strong"
            >
              <Mail size={17} aria-hidden="true" />
              Contact Me
            </a>
            <a
              href={portfolio.personal.github}
              target="_blank"
              rel="noreferrer"
              aria-label="Open GitHub profile"
              className="grid size-11 place-items-center rounded-full border border-line bg-surface/80 text-ink-muted transition hover:-translate-y-0.5 hover:border-accent hover:text-accent-strong"
            >
              <GitHubIcon size={18} />
            </a>
            <a
              href={portfolio.personal.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Open LinkedIn profile"
              className="grid size-11 place-items-center rounded-full border border-line bg-surface/80 text-ink-muted transition hover:-translate-y-0.5 hover:border-accent hover:text-accent-strong"
            >
              <LinkedInIcon size={18} />
            </a>
          </motion.div>

          <motion.dl
            variants={fadeUp}
            className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line text-left sm:grid-cols-3"
          >
            {portfolio.heroStats.map((stat) => (
              <div key={stat.label} className="bg-surface/85 p-5 backdrop-blur">
                <dd className="font-mono text-3xl font-semibold text-accent-strong">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-sm font-semibold text-ink">{stat.label}</dt>
                <p className="mt-2 font-mono text-xs uppercase tracking-wide text-ink-muted">
                  {stat.detail}
                </p>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[420px]"
        >
          {/* Detection-frame corners */}
          {frameCorners.map((corner) => (
            <span
              key={corner}
              aria-hidden="true"
              className={`absolute z-10 size-7 border-accent ${corner}`}
            />
          ))}
          <div className="relative m-3 aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-ink/10">
            <Image
              src="/MinhDuc.png"
              alt="Portrait of Ngo Pham Minh Duc"
              fill
              sizes="(min-width: 1024px) 420px, 86vw"
              priority
              className="object-cover object-center"
            />
            <div className="scan-line" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-white/90">
              <span>BaekMinhDuc</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
                Edge AI
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
