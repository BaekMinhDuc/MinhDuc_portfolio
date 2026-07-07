import Image from "next/image";
import type { Project } from "@/data/portfolio";

type ProjectVisualProps = {
  project: Project;
  index: number;
  /** Larger type treatment inside the case-study modal. */
  large?: boolean;
};

const frameCorners = [
  "left-2 top-2 border-l-2 border-t-2",
  "right-2 top-2 border-r-2 border-t-2",
  "bottom-2 left-2 border-b-2 border-l-2",
  "bottom-2 right-2 border-b-2 border-r-2",
];

/**
 * Project media slot. Renders the real screenshot when `project.image` is set;
 * otherwise falls back to a designed HUD placeholder so the card never looks empty.
 */
export function ProjectVisual({ project, index, large = false }: ProjectVisualProps) {
  const boxLabel = project.technical?.[0] ?? project.role ?? "AI SYSTEM";

  if (project.image) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-lg border border-line bg-canvas">
        <Image
          src={project.image}
          alt={`Preview of ${project.title}`}
          fill
          sizes={large ? "(min-width: 768px) 640px, 92vw" : "(min-width: 1024px) 560px, 92vw"}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className="grid-overlay relative aspect-video overflow-hidden rounded-lg border border-line bg-canvas"
      role="img"
      aria-label={`Illustration placeholder for ${project.title}`}
    >
      {frameCorners.map((corner) => (
        <span
          key={corner}
          aria-hidden="true"
          className={`absolute size-4 border-accent/70 ${corner}`}
        />
      ))}

      <span className="absolute left-5 top-4 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
        SRC {String(index + 1).padStart(2, "0")} · {project.period}
      </span>
      <span className="absolute right-5 top-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
        <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
        Live
      </span>

      {/* Faux detection bounding box */}
      <div className="absolute left-1/2 top-1/2 w-[58%] -translate-x-1/2 -translate-y-1/2">
        <div className="rounded border border-accent/80 bg-accent/[0.06] pb-[26%] shadow-[0_0_24px_-6px] shadow-accent/30" />
        <span
          className={`absolute -top-3 left-0 -translate-y-full rounded-sm bg-accent px-2 py-0.5 font-mono font-semibold uppercase tracking-wide text-white dark:text-[#062029] ${
            large ? "text-xs" : "text-[10px]"
          }`}
        >
          {boxLabel}
        </span>
      </div>

      <span className="absolute bottom-4 left-5 right-5 truncate font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
        {(project.tools ?? []).slice(0, 3).join(" · ")}
      </span>
    </div>
  );
}
