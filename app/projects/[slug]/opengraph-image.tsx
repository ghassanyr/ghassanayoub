import { ogImage, size } from "@/lib/og";
import { getProjects, loadProject } from "@/lib/projects";

export { size };
export const contentType = "image/png";
export const alt = "Project preview";

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { project } = await loadProject(slug);
  return ogImage(project.title, project.summary);
}
