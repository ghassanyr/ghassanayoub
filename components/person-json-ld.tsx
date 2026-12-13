import { site } from "@/content/site";

/** Tells search engines who the site is about and which profiles are theirs. */
export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    description: site.description,
    affiliation: { "@type": "CollegeOrUniversity", name: site.university },
    knowsAbout: ["Web development", "Blockchain"],
    sameAs: site.links.map((link) => link.href).filter((href) => href.startsWith("https://")),
  };

  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps any text from closing the tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
