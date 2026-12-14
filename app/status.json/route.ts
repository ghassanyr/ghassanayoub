import { health } from "@/lib/health";
import { getProjects } from "@/lib/projects";

// Read on every request, from what the checks have found so far.
export const dynamic = "force-dynamic";

export async function GET() {
  const urls = (await getProjects()).flatMap((project) =>
    project.status === "live" && project.links[0] ? [project.links[0].href] : [],
  );
  return Response.json(await health(urls), { headers: { "Cache-Control": "public, max-age=60" } });
}
