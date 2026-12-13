import { site } from "@/content/site";
import { getProjects } from "@/lib/projects";

export const dynamic = "force-static";

const escape = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

export async function GET() {
  const projects = (await getProjects()).toSorted((a, b) => b.date.localeCompare(a.date));
  const items = projects.map((project) => {
    const url = `${site.url}/projects/${project.slug}`;
    return `<item><title>${escape(project.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(project.date).toUTCString()}</pubDate><description>${escape(project.summary)}</description></item>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escape(site.name)}</title><link>${site.url}</link><description>${escape(site.description)}</description><language>en</language>${items.join("")}</channel></rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
