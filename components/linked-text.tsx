import { Fragment } from "react";

/** A bare domain such as doochy.net. The brackets keep it when splitting. */
const DOMAIN = /\b((?:[a-z0-9-]+\.)+(?:com|net|org))\b/;

/** Plain text from content/site.ts, with any domain in it turned into a link. */
export function LinkedText({ children }: { children: string }) {
  return children.split(DOMAIN).map((part, index) =>
    // Splitting on a captured group puts the matches at the odd positions.
    index % 2 === 0 ? (
      <Fragment key={index}>{part}</Fragment>
    ) : (
      <a
        key={index}
        href={`https://${part}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent underline-offset-4 hover:underline"
      >
        {part}
      </a>
    ),
  );
}
