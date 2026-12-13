import { site } from "@/content/site";
import { ogImage, size } from "@/lib/og";

export { size };
export const contentType = "image/png";
export const alt = site.name;

export default function Image() {
  return ogImage(site.name, site.description);
}
