import { site } from "@/content/site";
import { Glide } from "./glide";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-2xl font-semibold tracking-[-0.025em]">Ghassan Ayoub</p>
            <p className="mt-1 text-sm text-muted">
              {site.links.length > 0
                ? "Questions, ideas or a project you want to talk about."
                : "Placeholder: add your contact links in content/site.ts."}
            </p>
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
