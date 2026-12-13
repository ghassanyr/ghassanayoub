import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getProjects } from "@/lib/projects";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  return [
    { url: site.url },
    { url: `${site.url}/projects` },
    { url: `${site.url}/about` },
    ...projects.map((project) => ({ url: `${site.url}/projects/${project.slug}` })),
  ];
}
