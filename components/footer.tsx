import { site } from "@/content/site";
import { Glide } from "./glide";
import { Logo } from "./logo";

export function Footer() {
  const email = site.links.find((link) => link.href.startsWith("mailto:"));

  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="flex items-center gap-3 text-2xl font-semibold tracking-[-0.025em]">
              <Logo className="h-[1.1rem] w-auto shrink-0" />
              {site.name}
            </p>
            {email && (
              <p className="mt-1 text-sm text-muted">
                Made it this far?{" "}
                <a
                  href={email.href}
                  className="text-ink underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
                >
                  Say hi
                </a>
                .
              </p>
            )}
          </div>
          {site.links.length > 0 && (
            <Glide variant="pill" className="-mx-3 flex flex-wrap">
              {site.links.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  data-glide
                  className="rounded-lg px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink"
                >
                  {label}
                </a>
              ))}
            </Glide>
          )}
        </div>
        <div className="label flex flex-wrap justify-between gap-3">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          {/* {site.draft && <span>draft · placeholder content</span>} */}
        </div>
      </div>
    </footer>
  );
}
