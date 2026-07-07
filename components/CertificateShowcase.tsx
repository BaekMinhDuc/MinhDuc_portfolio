"use client";

import { motion } from "framer-motion";
import { ExternalLink, Sparkles } from "lucide-react";
import Image from "next/image";
import type { FeaturedCertificate } from "@/data/portfolio";
import { fadeUp } from "./SectionHeader";

type CertificateShowcaseProps = {
  certificates: FeaturedCertificate[];
};

export function CertificateShowcase({ certificates }: CertificateShowcaseProps) {
  const loopingCertificates = [...certificates, ...certificates];

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="mt-8 overflow-hidden rounded-xl border border-line bg-surface p-4 shadow-sm sm:p-6"
    >
      <div className="text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-accent-strong">
          <Sparkles size={14} aria-hidden="true" />
          Verified Certificates
        </div>
        <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink">
          Certificate Gallery
        </h3>
      </div>

      <div className="certificate-marquee mt-6" aria-label="Certificate gallery">
        <div className="certificate-track">
          {loopingCertificates.map((certificate, index) => (
            <a
              key={`${certificate.title}-${index}`}
              href={certificate.pdf}
              target="_blank"
              rel="noreferrer"
              className="group w-[min(82vw,370px)] shrink-0 rounded-xl border border-line bg-surface p-3 shadow-sm transition hover:-translate-y-1 hover:border-accent/60 hover:shadow-2xl hover:shadow-accent/10"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface-2/60">
                <Image
                  src={certificate.image}
                  alt={`Certificate preview: ${certificate.title}`}
                  fill
                  sizes="(max-width: 640px) 82vw, 370px"
                  className="object-contain p-2 transition duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute right-3 top-3 rounded-full bg-surface/90 px-3 py-1 font-mono text-xs font-semibold text-accent-strong shadow-sm backdrop-blur">
                  {certificate.date}
                </span>
              </div>

              <div className="px-2 pb-2 pt-4">
                <h4 className="font-display text-base font-semibold leading-6 tracking-tight text-ink">
                  {certificate.title}
                </h4>
                <p className="mt-2 font-mono text-xs font-medium uppercase leading-5 tracking-wide text-accent-strong">
                  {certificate.issuer}
                </p>
                <p className="mt-3 text-sm leading-6 text-ink-muted">
                  {certificate.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent-strong transition group-hover:text-ink">
                  Open Certificate
                  <ExternalLink
                    size={15}
                    aria-hidden="true"
                    className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
