"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import type { FeaturedCertificate } from "@/data/portfolio";

export function CertificateShowcase({
  certificates,
}: {
  certificates: FeaturedCertificate[];
}) {
  const animated = certificates.length > 1;
  const groups = animated ? [false, true] : [false];

  return (
    <div className="mt-12 border-t border-line pt-9">
      <div className="mb-6">
        <h3 className="text-xl font-semibold tracking-tight">
          Certificates
          <span className="ml-2 text-sm font-normal text-muted">
            / {String(certificates.length).padStart(2, "0")}
          </span>
        </h3>
      </div>
      <div
        id="certificate-gallery"
        className="certificate-viewport"
        role="region"
        aria-label="Certificate gallery"
      >
        <div
          className="certificate-rail"
          data-animated={animated}
          style={
            {
              "--marquee-duration": Math.max(30, certificates.length * 9) + "s",
            } as CSSProperties
          }
        >
          {groups.map((duplicate) => (
            <div
              key={String(duplicate)}
              className="certificate-group"
              aria-hidden={duplicate || undefined}
            >
              {certificates.map((certificate) => (
                <a
                  key={certificate.pdf}
                  href={certificate.pdf}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={duplicate ? -1 : undefined}
                  className="certificate-card panel group overflow-hidden transition hover:border-amber"
                  aria-label={"Open certificate PDF: " + certificate.title}
                >
                  <div className="relative m-3 aspect-[4/3] overflow-hidden rounded-xl bg-[#f4f2eb]">
                    <Image
                      src={certificate.image}
                      alt={duplicate ? "" : certificate.title}
                      fill
                      sizes="(max-width: 767px) 270px, 370px"
                      className="object-contain p-3 transition duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="px-5 pb-5 pt-2">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-mono text-[10px] text-muted">
                        {certificate.date}
                      </span>
                      <span className="flex items-center gap-1 text-[10px] font-medium text-amber">
                        PDF
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold leading-6">
                      {certificate.title}
                    </h4>
                    <p className="mt-2 text-[11px] leading-5 text-muted">
                      {certificate.issuer}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
