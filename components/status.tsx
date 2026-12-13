import type { Status } from "@/lib/projects";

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

export function StatusBadge({ status, className = "" }: { status: Status; className?: string }) {
  return (
    <span className={`label inline-flex shrink-0 items-center gap-2 ${className}`}>
      <span className={`size-1.5 rounded-full ${dots[status]}`} />
      {statusLabels[status]}
    </span>
  );
}
