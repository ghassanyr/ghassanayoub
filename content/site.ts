/**
 * Everything the site says about you lives here.
 * Projects live next door, one file each, in content/projects/.
 */

export type Link = { label: string; href: string };
export type TimelineEntry = {
  year: string;
  title: string;
  detail: string;
  /** A file name in content/projects/, without ".mdx": the entry then opens it. */
  project?: string;
};
export type Certificate = {
  title: string;
  issuer: string;
  year: string;
  /** The issuer's verification page, or a file such as "/certificates/name.pdf". */
  href?: string;
};

export const site = {
  /**
   * While true, search engines are asked not to index the site and the footer
   * says the content is a draft. Set to false once the placeholders are gone.
   */
  draft: false,

  url: "https://ghassanayoub.com",
  name: "Ghassan Ayoub",
  description: "Computer engineering student building web and blockchain projects.",
  university: "Fenerbahçe University",

  /** Shown in search results and browser tabs, not on the pages themselves. */
  search: {
    homeTitle: "Ghassan Ayoub · Computer engineering student",
    home: "Ghassan Ayoub is a computer engineering student at Fenerbahçe University who builds web and blockchain projects.",
    about: "About Ghassan Ayoub: computer engineering at Fenerbahçe University, web development, blockchain and IEEE web and IT work.",
    projects: "Projects by Ghassan Ayoub, including Doochy, a market analysis workspace, and a client portal for a UK accounting firm.",
  },

  /** A file in public/, offered on the About page. Empty hides the button. */
  cv: "/Ghassan-Ayoub-CV.pdf",

  intro: "I build web and blockchain projects, usually things I wished existed.",
  now: "Building doochy.net, a market analysis workspace",

  bio: [
    "I study computer engineering at Fenerbahçe University, and I've been into computers for as long as I can remember.",
    "These days I focus on web development and blockchain, and I'm always open to collaborating."
  ],

  links: [
    { label: "Email", href: "mailto:ghassann.ayoub@gmail.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ghassan-ayoub-77474831a" },
    { label: "GitHub", href: "https://github.com/ghassanyr" },
  ] as Link[],

  timeline: [
    { year: "2026", title: "Servodata website", detail: "Rebuilding the company's site in English and Turkish", project: "servodata" },
    { year: "2026", title: "Doochy", detail: "Started as a personal trading project, now a market analysis workspace at doochy.net", project: "doochy" },
    { year: "2026", title: "IEEE Webmaster & IT Lead", detail: "Leading the web and IT team at the university's IEEE student branch, built ieeefbu.com along with team members", project: "ieeefbu" },
    { year: "2025", title: "First production app", detail: "Built the digital tax platform for Red & Black Finance UK, redblackfinance.com", project: "redblackfinance" },
    { year: "2025", title: "Joined IEEE", detail: "Began computer engineering at Fenerbahçe University and joined its IEEE branch" },
    { year: "2023", title: "Where it started", detail: "Began exploring web3 & blockchain technologies" },
  ] as TimelineEntry[],

  /** Newest first. The About page leaves the section out while this is empty. */
  certificates: [
    { title: "ÜNIDES'ten destek almaya hak kazanma", issuer: "ÜNIDES", year: "2026", href: "/certificates/unides.pdf" },
    { title: "IEEE FBU Başkanlar Çalıştayı Teşekkür Sertifikası", issuer: "IEEE FBU", year: "2025", href: "/certificates/calistay.pdf" },
    { title: "IEEE FBU Deneyim Zirvesi Teşekkür Belgesi", issuer: "IEEE FBU", year: "2026", href: "/certificates/zirve.pdf" },
  ] as Certificate[],
};
