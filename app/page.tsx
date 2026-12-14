import type { Metadata } from "next";
import Link from "next/link";
import { Glide } from "@/components/glide";
import { LinkedText } from "@/components/linked-text";
import { Page } from "@/components/page";
import { PersonJsonLd } from "@/components/person-json-ld";
import { ProjectCard, type CardShape } from "@/components/project-card";
import { site } from "@/content/site";
import { getProjects } from "@/lib/projects";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: site.search.homeTitle },
  description: site.search.home,
  alternates: alternates("/"),
};

/** Six fills the grid exactly: the large card, two beside it, one row of three. */
const HOME_LIMIT = 6;

/**
 * Bento placement: one large card, two small ones beside it, then rows of
 * three. The last row always stretches to fill, whatever the count. A card
 * spanning more than one column is `wide`, and lays itself out by its width.
 */
function placement(index: number, count: number): { shape: CardShape; span: string } {
  if (index === 0) {
    const tall = count >= 3 ? "lg:row-span-2" : "";
    const wide = count === 1 ? "lg:col-span-3" : "lg:col-span-2";
    return { shape: "large", span: `sm:col-span-2 ${wide} ${tall}` };
  }
  if (count === 2) return { shape: "small", span: "sm:col-span-2 lg:col-span-1" };

  // Two columns (sm): the large card is a full row, so an unpaired last card is too.
  const lone = index === count - 1 && (count - 1) % 2 === 1;

  // Three columns (lg): stretch whatever is left in the last row.
  let columns = 1;
  const rest = count - 3;
  if (index >= 3 && index >= 3 + rest - (rest % 3)) {
    if (rest % 3 === 1) columns = 3;
    else if (index === count - 2) columns = 2;
  }

  const large = ["lg:col-span-1", "lg:col-span-2", "lg:col-span-3"][columns - 1];
  return {
    shape: lone || columns > 1 ? "wide" : "small",
    span: `${lone ? "sm:col-span-2" : ""} ${large}`,
  };
}

export default async function Home() {
  const all = await getProjects();
  const projects = all.filter((project) => project.featured).slice(0, HOME_LIMIT);
  const recent = site.timeline.slice(0, 3);

  return (
    <Page>
      <PersonJsonLd />
      <section>
        <h1 className="rise text-[clamp(2.75rem,9vw,4.75rem)] leading-[1.02] font-semibold tracking-[-0.045em]">
          {site.name}
          <span aria-hidden="true" className="cursor" />
        </h1>
        <p
          className="rise mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted sm:text-xl"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          {site.intro}
        </p>
        <p className="rise mt-6 flex items-start gap-3 text-sm" style={{ "--i": 2 } as React.CSSProperties}>
          <span className="pulse mt-[0.4rem] size-1.5 shrink-0 rounded-full bg-(--live)" />
          <span>
            <span className="label mr-2">now</span>
            <LinkedText>{site.now}</LinkedText>
          </span>
        </p>
      </section>

      {projects.length > 0 && (
        <section
          className="rise mt-20 sm:mt-28"
          style={{ "--i": 3 } as React.CSSProperties}
          aria-labelledby="work"
        >
          <div className="mb-4 flex items-baseline justify-between">
            <h2 id="work" className="label">
              selected work
            </h2>
            <Link href="/projects" className="group text-sm text-muted transition-colors hover:text-ink">
              {all.length > projects.length ? `All ${all.length} projects` : "All projects"}{" "}
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 ease-bench group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
          <Glide variant="frame" className="overflow-clip rounded-[14px] border border-line">
            <div className="-mr-0.5 -mb-0.5 grid sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => {
                const { shape, span } = placement(index, projects.length);
                return (
                  <div key={project.slug} className={`border-r border-b border-line bg-bg ${span}`}>
                    <ProjectCard project={project} shape={shape} />
                  </div>
                );
              })}
            </div>
          </Glide>
        </section>
      )}

      <section className="mt-20 grid gap-10 sm:mt-28 md:grid-cols-2 md:gap-16" aria-labelledby="about">
        <div>
          <h2 id="about" className="label">
            about
          </h2>
          <p className="mt-4 leading-relaxed text-pretty text-muted">{site.bio[0]}</p>
          <Link href="/about" className="group mt-4 inline-block text-sm font-medium">
            More about me{" "}
            <span
              aria-hidden="true"
              className="inline-block text-accent transition-transform duration-300 ease-bench group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
        <ol className="divide-y divide-line border-y border-line">
          {recent.map((entry) => (
            <li
              key={entry.year + entry.title}
              className="group relative grid grid-cols-[3.5rem_1fr] items-baseline gap-3 py-3.5"
            >
              <span className="label tabular-nums">{entry.year}</span>
              {entry.project ? (
                // The ::after stretches the link over the whole row.
                <Link href={`/projects/${entry.project}`} className="text-sm after:absolute after:inset-0">
                  {entry.title}{" "}
                  <span
                    aria-hidden="true"
                    className="inline-block text-accent transition-transform duration-300 ease-bench group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              ) : (
                <span className="text-sm">{entry.title}</span>
              )}
            </li>
          ))}
        </ol>
      </section>
    </Page>
  );
}
