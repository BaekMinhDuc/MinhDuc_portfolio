"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Cpu, Download, Eye, Mic } from "lucide-react";
import Image from "next/image";
import { portfolio } from "@/data/portfolio";
import { SocialIcon } from "./SocialIcon";

export function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="page-container hero-grid">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="min-w-0"
        >
          <h1 className="hero-name">{portfolio.personal.name}</h1>
          <p className="mt-5 text-lg font-medium text-accent sm:text-xl">
            AI Engineer & AI Researcher
          </p>
          <p className="mt-4 max-w-lg text-sm leading-7 text-muted">
            {portfolio.personal.intro}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="pill">
              <Eye size={13} aria-hidden="true" />
              Computer Vision
            </span>
            <span className="pill tone-violet">
              <Mic size={13} aria-hidden="true" />
              Speech AI
            </span>
            <span className="pill tone-blue">
              <Cpu size={13} aria-hidden="true" />
              Edge AI
            </span>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className="button-primary">
              View projects
              <ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <a
              href={portfolio.personal.cv}
              download
              className="button-secondary"
            >
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
          </div>
          <div className="mt-6 flex items-center gap-3">
            {portfolio.contacts.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={contact.href.startsWith("http") ? "noreferrer" : undefined}
                className="icon-button"
                aria-label={
                  contact.label === "Email"
                    ? "Email Minh Duc"
                    : "Open " + contact.label + " profile"
                }
              >
                <SocialIcon name={contact.label} size={17} />
              </a>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="hero-portrait"
        >
          <Image
            src="/MinhDuc.png"
            alt={portfolio.personal.name}
            fill
            sizes="(min-width: 1024px) 300px, (min-width: 768px) 28vw, 260px"
            preload
            className="object-cover object-center"
          />
        </motion.div>
      </div>
    </section>
  );
}
