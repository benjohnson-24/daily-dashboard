import type { Priority } from "../types";

const styleByPriority: Record<Priority, string> = {
  low: "bg-sky-400/15 text-sky-300 ring-sky-400/20",
  medium: "bg-violet-400/15 text-violet-300 ring-violet-400/20",
  high: "bg-amber-400/15 text-amber-300 ring-amber-400/20",
};

export function PriorityBadge({ priority }: { priority?: Priority }) {
  if (!priority) return null;

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${styleByPriority[priority]}`}
    >
      {priority}
    </span>
  );
}
