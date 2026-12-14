import type { Metadata } from "next";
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

      <section className="rise mt-20" style={{ "--i": 2 } as React.CSSProperties} aria-labelledby="timeline">
        <h2 id="timeline" className="label">
          timeline
        </h2>
        <Glide variant="row" className="mt-6">
          <ol>
            {site.timeline.map((entry) => (
              <li key={entry.year + entry.title} data-glide className="grid grid-cols-[3.5rem_1.25rem_1fr] sm:grid-cols-[6rem_2rem_1fr]">
                <span className="label pt-5 pl-3 tabular-nums">{entry.year}</span>
                <span aria-hidden="true" className="relative flex justify-center">
                  <span className="absolute inset-y-0 w-px bg-line-strong" />
                  <span className="relative mt-6 size-[7px] rounded-full border border-accent bg-bg" />
                </span>
                <div className="py-4 pr-3 pl-2">
                  <h3 className="font-medium">{entry.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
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
                const row = "grid grid-cols-[3.5rem_1fr_auto] items-baseline sm:grid-cols-[6rem_1fr_auto]";
                const content = (
                  <>
                    <span className="label pl-3 tabular-nums">{year}</span>
                    <div className="py-4 pr-3 pl-7 sm:pl-10">
                      <h3 className="font-medium">{title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{issuer}</p>
                    </div>
                  </>
                );
                return (
                  <li key={year + title}>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" data-glide className={`group ${row}`}>
                        {content}
                        <span className="label col-start-2 -mt-2 pb-4 pl-7 transition-colors group-hover:text-accent sm:col-start-3 sm:mt-0 sm:pr-3 sm:pb-0 sm:pl-0">
                          {opens(href)} <span aria-hidden="true">↗</span>
                        </span>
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
