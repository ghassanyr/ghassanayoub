import type { Metadata } from "next";
import { Page } from "@/components/page";
import { ProjectCard } from "@/components/project-card";
import { ProjectFilter } from "@/components/project-filter";
import { site } from "@/content/site";
import { getProjects } from "@/lib/projects";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Projects",
  alternates: alternates("/projects"),
  description: site.search.projects,
};

export default async function Projects() {
  const projects = await getProjects();

  return (
    <Page>
      <h1 className="rise text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Projects</h1>
      <p className="rise mt-4 mb-12 max-w-xl text-lg text-muted" style={{ "--i": 1 } as React.CSSProperties}>
        What I have built and what I am building.
      </p>
      <div className="rise" style={{ "--i": 2 } as React.CSSProperties}>
        <ProjectFilter
          items={projects.map((project) => ({
            slug: project.slug,
            status: project.status,
            card: <ProjectCard project={project} />,
          }))}
        />
      </div>
    </Page>
  );
}
