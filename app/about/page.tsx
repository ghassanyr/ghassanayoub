import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Glide } from "@/components/glide";
import { LinkedText } from "@/components/linked-text";
import { Page } from "@/components/page";
import { site } from "@/content/site";
import { alternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About",
  alternates: alternates("/about"),
  description: site.search.about,
};

/** What a certificate's link opens. */
function opens(href: string) {
  if (/^https?:/.test(href)) return "verify";
  return /\.pdf$/i.test(href) ? "PDF" : "image";
}

export default function About() {
  return (
    <Page>
      <h1 className="rise text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">About</h1>
      <div className="rise mt-6 max-w-2xl space-y-5 text-lg leading-relaxed text-pretty text-muted" style={{ "--i": 1 } as React.CSSProperties}>
        {site.bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {site.cv && (
        <p className="rise mt-8" style={{ "--i": 1 } as React.CSSProperties}>
          <a
            href={site.cv}
            download
            className="group inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2 text-sm font-medium transition-colors hover:border-accent"
          >
            Download CV
            <span
              aria-hidden="true"
              className="inline-block text-accent transition-transform duration-300 ease-bench group-hover:translate-y-0.5"
            >
              ↓
            </span>
          </a>
        </p>
      )}

      <section className="rise mt-20" style={{ "--i": 2 } as React.CSSProperties} aria-labelledby="timeline">
        <h2 id="timeline" className="label">
          timeline
        </h2>
        <Glide variant="row" className="mt-6">
          <ol>
            {site.timeline.map((entry) => (
              <li key={entry.year + entry.title} data-glide className="group relative grid grid-cols-[3.5rem_1.25rem_1fr] sm:grid-cols-[6rem_2rem_1fr]">
                <span className="label pt-5 pl-3 tabular-nums">{entry.year}</span>
                <span aria-hidden="true" className="relative flex justify-center">
                  <span className="absolute inset-y-0 w-px bg-line-strong" />
                  <span className="relative mt-6 size-[7px] rounded-full border border-accent bg-bg" />
                </span>
                <div className="py-4 pr-3 pl-2">
                  <h3 className="font-medium">
                    {entry.project ? (
                      // The ::after stretches the link over the whole row.
                      <Link href={`/projects/${entry.project}`} className="after:absolute after:inset-0">
                        {entry.title}{" "}
                        <span
                          aria-hidden="true"
                          className="inline-block text-accent transition-transform duration-300 ease-bench group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </Link>
                    ) : (
                      entry.title
                    )}
                  </h3>
                  {/* Domains in the text stay clickable above the row's link. */}
                  <p className="mt-1 text-sm leading-relaxed text-muted [&_a]:relative [&_a]:z-10">
                    <LinkedText>{entry.detail}</LinkedText>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Glide>
      </section>

      {site.certificates.length > 0 && (
        <section className="rise mt-20" style={{ "--i": 3 } as React.CSSProperties} aria-labelledby="certificates">
          <h2 id="certificates" className="label">
            certificates
          </h2>
          <Glide variant="row" className="mt-6">
            <ul>
              {site.certificates.map(({ title, issuer, year, href }) => {
                // The left padding lines the titles up with the timeline's.
                const row = "grid grid-cols-[3.5rem_1fr_auto] items-center sm:grid-cols-[6rem_1fr_auto]";
                const preview = href && /^\/.+\.pdf$/i.test(href) ? href.replace(/\.pdf$/i, ".jpg") : null;
                const content = (
                  <>
                    <span className="label self-start pt-4 pl-3 tabular-nums">{year}</span>
                    <div className="py-4 pr-3 pl-7 sm:pl-10">
                      <h3 className="font-medium">{title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{issuer}</p>
                      {href && !preview && (
                        <p className="label mt-2 transition-colors group-hover:text-accent">
                          {opens(href)} <span aria-hidden="true">↗</span>
                        </p>
                      )}
                    </div>
                    {preview ? (
                      <Image
                        src={preview}
                        alt=""
                        width={480}
                        height={339}
                        sizes="(min-width: 640px) 128px, 96px"
                        className="my-3 mr-3 w-24 rounded-sm border border-line bg-white transition-[border-color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:border-accent sm:w-32"
                      />
                    ) : (
                      <span />
                    )}
                  </>
                );
                return (
                  <li key={year + title}>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${title}, ${issuer}, ${year} (${opens(href)})`}
                        data-glide
                        className={`group ${row}`}
                      >
                        {content}
                      </a>
                    ) : (
                      <div className={row}>{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Glide>
        </section>
      )}
    </Page>
  );
}
