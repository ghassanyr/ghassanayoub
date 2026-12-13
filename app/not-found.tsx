import Link from "next/link";
import { Page } from "@/components/page";

export default function NotFound() {
  return (
    <Page>
      <p className="label">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
        Nothing on this bench
        <span aria-hidden="true" className="cursor" />
      </h1>
      <p className="mt-4 text-muted">The page you were after has moved or never existed.</p>
      <Link href="/" className="mt-8 inline-block rounded-lg border border-line-strong px-4 py-2 text-sm font-medium transition-colors hover:border-accent">
        Back home
      </Link>
    </Page>
  );
}
