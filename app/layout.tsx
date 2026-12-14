import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { DotGlow } from "@/components/dot-glow";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { InlineScript } from "@/components/inline-script";
import { VisitPing } from "@/components/visit-ping";
import { site } from "@/content/site";
import { alternates } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
  alternates: alternates(),
  robots: site.draft ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f5f0" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0d" },
  ],
};

// Picks the theme and arms the one-off entrance animation before first paint.
const boot = `(function(){var d=document.documentElement,t;try{t=localStorage.getItem("theme")}catch(e){}
if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
d.dataset.theme=t;d.dataset.intro="";setTimeout(function(){delete d.dataset.intro},1600)})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <InlineScript html={boot} />
      </head>
      <body className="relative isolate flex min-h-svh flex-col font-sans">
        <div aria-hidden="true" className="backdrop" />
        <DotGlow />
        <VisitPing />
        <a
          href="#main"
          className="sr-only rounded-lg bg-surface px-3 py-2 text-sm focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60]"
        >
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
