import type { Status } from "@/lib/projects";
import { LiveStatus } from "./live-status";

export const statusLabels: Record<Status, string> = {
  live: "live",
  building: "building",
  done: "done",
};

const dots: Record<Status, string> = {
  live: "bg-(--live) pulse",
  building: "bg-(--building)",
  done: "bg-(--done)",
};

type Props = {
  status: Status;
  className?: string;
  /** The project's address. A live project is shown as the server last found it. */
  url?: string;
  /** Also says how long ago it answered. */
  detailed?: boolean;
};

export function StatusBadge({ status, className = "", url, detailed }: Props) {
  if (status === "live" && url) return <LiveStatus url={url} detailed={detailed} className={className} />;

  return (
    <span className={`label inline-flex shrink-0 items-center gap-2 ${className}`}>
      <span className={`size-1.5 rounded-full ${dots[status]}`} />
      {statusLabels[status]}
    </span>
  );
}
