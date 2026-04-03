import { ChevronDown, ChevronUp, Pencil, Plus, Trash2 } from "lucide-react";
import type { TodoItem } from "../types";
import { Card } from "./Card";
import { PriorityBadge } from "./PriorityBadge";

type SectionListProps = {
  title: string;
  subtitle: string;
  emptyMessage: string;
  accentClassName: string;
  items: TodoItem[];
  onAdd: () => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
  onMoveUp: (id: string) => void;
  onMoveDown: (id: string) => void;
};

export function SectionList({
  title,
  subtitle,
  emptyMessage,
  accentClassName,
  items,
  onAdd,
  onEdit,
  onDelete,
  onToggle,
  onMoveUp,
  onMoveDown,
}: SectionListProps) {
  const completed = items.filter((item) => item.completed).length;

  return (
    <Card
      title={title}
      subtitle={`${subtitle} • ${completed}/${items.length} completed`}
      action={
        <button
          type="button"
          onClick={onAdd}
          className={`inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-sm font-semibold transition hover:border-slate-500 ${accentClassName}`}
        >
          <Plus size={16} />
          Add
        </button>
      }
    >
      <div className="space-y-3">
        {items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-700/70 p-4 text-sm text-slate-400">
            {emptyMessage}
          </div>
        ) : (
          items.map((item, index) => (
            <div
              key={item.id}
              className={`group rounded-2xl border border-slate-800/90 bg-slate-900/70 p-4 shadow-md transition duration-200 ${
                item.completed ? "opacity-80" : "hover:-translate-y-0.5 hover:shadow-xl"
              }`}
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => onToggle(item.id)}
                  className={`mt-0.5 h-6 w-6 rounded-full border-2 transition ${
                    item.completed
                      ? "animate-pop border-emerald-300 bg-emerald-400 shadow-[0_0_0_4px_rgba(16,185,129,0.15)]"
                      : "border-slate-500 hover:border-emerald-300"
                  }`}
                  aria-label={`Mark ${item.title} as ${item.completed ? "incomplete" : "complete"}`}
                >
                  <span className="sr-only">
                    {item.completed ? "Completed" : "Not completed"}
                  </span>
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p
                      className={`text-sm font-medium ${
                        item.completed ? "text-slate-400 line-through" : "text-slate-100"
                      }`}
                    >
                      {item.title}
                    </p>
                    <PriorityBadge priority={item.priority} />
                  </div>
                  {item.note ? <p className="mt-1 text-xs text-slate-400">{item.note}</p> : null}
                </div>

                <div className="flex items-center gap-1 transition md:opacity-0 md:group-hover:opacity-100">
                  <button
                    type="button"
                    onClick={() => onMoveUp(item.id)}
                    disabled={index === 0}
                    className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-slate-200 disabled:cursor-not-allowed disabled:opacity-30"
                    aria-label="Move item up"
                  >
                    <ChevronUp size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onMoveDown(item.id)}
                    disabled={index === items.length - 1}
                    className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-slate-200 disabled:cursor-not-allowed disabled:opacity-30"
                    aria-label="Move item down"
                  >
                    <ChevronDown size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onEdit(item.id)}
                    className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-blue-300"
                    aria-label="Edit item"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-rose-300"
                    aria-label="Delete item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
