import { ImageResponse } from "next/og";
import { mark } from "@/lib/mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon. Square edged: the phone rounds the corners itself. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0c0c0d" }}>
        <svg width="180" height="180" viewBox="0 0 32 32">
          <path d={mark.g} fill="none" stroke="#eeede8" strokeWidth={mark.stroke} />
          <rect {...mark.underscore} fill="#9d8fff" />
        </svg>
      </div>
    ),
    size,
  );
}
