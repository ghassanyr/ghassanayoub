"use client";

import { startTransition, useState, ViewTransition, type ReactNode } from "react";
import type { Status } from "@/lib/projects";
import { Glide } from "./glide";
import { statusLabels } from "./status";

type Item = { slug: string; status: Status; card: ReactNode };
type Filter = Status | "all";

export function ProjectFilter({ items }: { items: Item[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const present = (Object.keys(statusLabels) as Status[]).filter((status) =>
    items.some((item) => item.status === status),
  );
  const options: Filter[] = ["all", ...present];
  const count = (option: Filter) =>
    option === "all" ? items.length : items.filter((item) => item.status === option).length;
  const visible = items.filter((item) => filter === "all" || item.status === filter);
  // Decided by the total, so the columns do not jump around while filtering.
  const columns = items.length > 4 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2";

  return (
    <>
      {present.length > 1 && (
        <Glide
          variant="pill"
          restKey={filter}
          role="group"
          aria-label="Filter by status"
          className="-mx-1 mb-6 flex flex-wrap gap-1"
        >
          {options.map((option) => (
            <button
              key={option}
              type="button"
              data-glide
              data-glide-rest={filter === option ? "" : undefined}
              aria-pressed={filter === option}
              // A transition lets the cards move to their new places.
              onClick={() => startTransition(() => setFilter(option))}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-sm transition-colors hover:text-ink ${filter === option ? "text-ink" : "text-muted"}`}
            >
              {option === "all" ? "all" : statusLabels[option]}
              <span className="label ml-2">{count(option)}</span>
            </button>
          ))}
        </Glide>
      )}

      <Glide variant="frame" restKey={filter} className="overflow-clip rounded-[14px] border border-line">
        <div className={`-mr-0.5 -mb-0.5 grid ${columns}`}>
          {visible.map((item) => (
            <ViewTransition key={item.slug} default="none" enter="auto" exit="auto" update="auto">
              <div className="border-r border-b border-line bg-bg">{item.card}</div>
            </ViewTransition>
          ))}
        </div>
      </Glide>
    </>
  );
}
