import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { mark } from "@/lib/mark";

export const size = { width: 1200, height: 630 };

/** The card shown when a link to the site is shared. */
export function ogImage(title: string, subtitle: string) {
  const line = "#252529";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0c0c0d",
          color: "#eeede8",
          border: `1px solid ${line}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 28, color: "#a5a39c" }}>
          <svg width="36" height="30" viewBox={mark.tightViewBox}>
            <path d={mark.g} fill="none" stroke="#eeede8" strokeWidth={mark.stroke} />
            <rect {...mark.underscore} fill="#9d8fff" />
          </svg>
          {new URL(site.url).host}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 12, fontSize: 92, letterSpacing: -4 }}>
            {title}
            <div style={{ width: 44, height: 10, marginBottom: 20, background: "#9d8fff" }} />
          </div>
          <div style={{ fontSize: 34, color: "#a5a39c", maxWidth: 900 }}>{subtitle}</div>
        </div>
      </div>
    ),
    size,
  );
}
