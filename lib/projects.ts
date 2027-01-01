import { readdir } from "node:fs/promises";
import path from "node:path";
import { cache, type ComponentType } from "react";
import type { Shot } from "@/components/screenshots";
import type { Link } from "@/content/site";

export type Status = "live" | "building" | "done";

export type ProjectMeta = {
  title: string;
  /** Optional longer title for search results and the browser tab. */
  searchTitle?: string;
  /** One line of text everywhere, except on the project page, where a "\n" starts a new line. */
  summary: string;
  status: Status;
  /** ISO date. Gives the year shown on the site and the RSS publish date. */
  date: string;
  role: string;
  stack: string[];
  links: Link[];
  /** Shown on the home page. */
  featured?: boolean;
  /** Lower comes first. */
  order: number;
  /** Optional image in public/, replacing the generated cover. */
  cover?: string;
  /** Screenshots for the case study, imported at the top of the project file. */
  shots?: Shot[];
  /**
   * Optional: force a generated cover style (0 ridges, 1 orbits, 2 traces,
   * 3 blocks), or a drawing made for one project: "trade" (candlestick trade
   * plan), "carry" (last year's form matched to this year's) or "certificate"
   * (a student branch's certificate of participation), "podium" (a friends'
   * weekly leaderboard) or "transit" (a city's transit map with one planned route).
   */
  motif?: number | "trade" | "carry" | "certificate" | "podium" | "transit";
};

export type Project = ProjectMeta & { slug: string; summaryLines: string[] };

const directory = path.join(process.cwd(), "content/projects");

export async function loadProject(slug: string) {
  const mod = (await import(`@/content/projects/${slug}.mdx`)) as unknown as {
    default: ComponentType;
    meta: ProjectMeta;
  };
  const summaryLines = mod.meta.summary.split("\n");
  const project: Project = { ...mod.meta, slug, summary: summaryLines.join(" "), summaryLines };
  return { project, Body: mod.default };
}

export const getProjects = cache(async (): Promise<Project[]> => {
  const files = await readdir(directory);
  const projects = await Promise.all(
    files
      .filter((file) => file.endsWith(".mdx"))
      .map(async (file) => (await loadProject(file.slice(0, -4))).project),
  );
  return projects.sort((a, b) => a.order - b.order);
});

export const yearOf = (project: ProjectMeta) => project.date.slice(0, 4);
