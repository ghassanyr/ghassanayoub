import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Cover } from "@/components/cover";
import { Page } from "@/components/page";
import { Screenshots } from "@/components/screenshots";
import { StatusBadge } from "@/components/status";
import { getProjects, loadProject, yearOf } from "@/lib/projects";
import { alternates } from "@/lib/seo";

// Only the slugs that exist at build time; anything else is a 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = (await getProjects()).find((entry) => entry.slug === slug);
  if (!project) return {};
  return {
    title: project.searchTitle ?? project.title,
    description: project.summary,
    alternates: alternates(`/projects/${slug}`),
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const projects = await getProjects();
  const index = projects.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();

  const { project, Body } = await loadProject(slug);
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : null;

  const facts = [
    { term: "year", value: yearOf(project) },
    { term: "status", value: <StatusBadge status={project.status} url={project.links[0]?.href} detailed className="!text-sm !text-ink" /> },
    { term: "role", value: project.role },
    { term: "stack", value: project.stack.join(", ") },
  ];

  return (
    <Page>
      <article>
        <Link href="/projects" className="label group inline-block hover:text-ink">
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 ease-bench group-hover:-translate-x-1"
          >
            ←
          </span>{" "}
          all projects
        </Link>

        <ViewTransition name={`title-${slug}`} share="morph" default="none">
          <h1 className="mt-6 w-fit text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
            {project.title}
          </h1>
        </ViewTransition>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-muted">
          {project.summaryLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>

        <ViewTransition name={`cover-${slug}`} share="morph" default="none">
          <Cover
            slug={slug}
            image={project.cover}
            motif={project.motif}
            className="mt-10 aspect-[16/10] sm:aspect-[21/9]"
          />
        </ViewTransition>

        <div className="mt-4 overflow-clip rounded-[10px] border border-line">
          <dl className="-mr-0.5 -mb-0.5 grid grid-cols-2 md:grid-cols-4">
            {facts.map(({ term, value }) => (
              <div key={term} className="border-r border-b border-line bg-bg px-4 py-3">
                <dt className="label">{term}</dt>
                <dd className="mt-1.5 text-sm">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {project.links.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2 text-sm font-medium transition-colors hover:border-accent"
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="inline-block text-accent transition-transform duration-300 ease-bench group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}

        {project.shots && <Screenshots shots={project.shots} />}

        <div className="prose mt-14">
          <Body />
        </div>
      </article>

      {next && (
        <Link
          href={`/projects/${next.slug}`}
          className="group mt-20 flex justify-end border-y border-line py-6 text-right"
        >
          <span className="sr-only">Next project: </span>
          <span className="text-xl font-semibold tracking-[-0.02em]">
            {next.title}{" "}
            <span
              aria-hidden="true"
              className="inline-block text-accent transition-transform duration-300 ease-bench group-hover:translate-x-1"
            >
              →
            </span>
          </span>
        </Link>
      )}
    </Page>
  );
}
