import Link from "next/link";
import { ViewTransition } from "react";
import { yearOf, type Project } from "@/lib/projects";
import { Cover } from "./cover";
import { StatusBadge } from "./status";

/** `large`, `small` and `wide` are the home page bento; `grid` is the Projects page. */
export type CardShape = "large" | "small" | "wide" | "grid";

// `wide` turns sideways only when its cell is wide enough (a container query).
const layouts: Record<CardShape, string> = {
  large: "flex-col",
  small: "flex-col",
  wide: "flex-col @lg:flex-row",
  grid: "flex-col",
};

const covers: Record<CardShape, string> = {
  large: "aspect-[16/10] lg:aspect-auto lg:min-h-64 lg:flex-1",
  small: "aspect-[16/10] lg:aspect-[16/9]",
  wide: "aspect-[16/10] @lg:aspect-auto @lg:min-h-48 @lg:w-1/2",
  grid: "aspect-[16/10]",
};

export function ProjectCard({ project, shape = "grid" }: { project: Project; shape?: CardShape }) {
  const { slug, title, summary, status, stack } = project;

  return (
    <Link
      href={`/projects/${slug}`}
      data-glide
      className="group @container flex h-full flex-col p-4 focus-visible:-outline-offset-2 sm:p-5"
    >
      <div className={`flex flex-1 gap-4 ${layouts[shape]}`}>
      <ViewTransition name={`cover-${slug}`} share="morph" default="none">
        <Cover slug={slug} image={project.cover} motif={project.motif} className={covers[shape]} />
      </ViewTransition>

      <div className={`flex flex-col gap-2 ${shape === "wide" ? "@lg:w-1/2 @lg:justify-center @lg:px-2" : ""}`}>
        <div className="flex items-center justify-between gap-4">
          <ViewTransition name={`title-${slug}`} share="morph" default="none">
            <h3
              className={`w-fit font-semibold tracking-[-0.02em] ${shape === "large" ? "text-2xl" : "text-lg"}`}
            >
              {title}
            </h3>
          </ViewTransition>
          <StatusBadge status={status} url={project.links[0]?.href} />
        </div>
        <p className={`text-pretty text-muted ${shape === "large" ? "max-w-md text-base" : "text-sm leading-relaxed"}`}>
          {summary}
        </p>
        <p className="label mt-1">
          {yearOf(project)} · {stack.join(" / ")}
        </p>
      </div>
      </div>
    </Link>
  );
}
