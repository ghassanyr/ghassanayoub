/**
 * Everything the site says about you lives here.
 * Projects live next door, one file each, in content/projects/.
 */

export type Link = { label: string; href: string };
export type TimelineEntry = { year: string; title: string; detail: string };

export const site = {
  /**
   * While true, search engines are asked not to index the site and the footer
   * says the content is a draft. Set to false once the placeholders are gone.
   */
  draft: true,

  url: "https://ghassanayoub.com",
  name: "Ghassan Ayoub",
  description: "Projects and notes by Ghassan Ayoub.",

  intro: "Placeholder: one honest sentence about what you make and why.",
  now: "Placeholder: the thing you are working on this month",

  bio: [
    "Placeholder: who you are, in two or three sentences. What you do, where you are and what you care about.",
    "Placeholder: how you got here, and what kind of work or conversation you are open to.",
  ],

  /**
   * Contact links, shown in the footer and on the About page. Only what you list
   * here is published. Examples:
   *   { label: "GitHub", href: "https://github.com/your-handle" },
   *   { label: "Email", href: "mailto:you@example.com" },
   */
  links: [] as Link[],

  timeline: [
    { year: "2026", title: "Placeholder: what you do now", detail: "One line on the role, team or focus." },
    { year: "2024", title: "Placeholder: an earlier chapter", detail: "One line on what you learned or shipped." },
    { year: "2022", title: "Placeholder: where it started", detail: "One line on the first thing that mattered." },
  ] as TimelineEntry[],
};
