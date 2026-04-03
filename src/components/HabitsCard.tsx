import { Check } from "lucide-react";
import type { HabitDefinition } from "../types";
import { Card } from "./Card";

type HabitsCardProps = {
  habits: Record<string, boolean>;
  definitions: HabitDefinition[];
  onToggle: (habitId: string) => void;
};

export function HabitsCard({ habits, definitions, onToggle }: HabitsCardProps) {
  const completedCount = definitions.filter((habit) => habits[habit.id]).length;

  return (
    <Card
      title="Daily Habits"
      subtitle={`${completedCount}/${definitions.length} completed today`}
      icon={<Check className="h-5 w-5 text-indigo-300" />}
      action={
        <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-200">
          Recurring
        </span>
      }
    >
      {definitions.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-700 bg-slate-950/40 p-4 text-sm text-slate-400">
          No habits configured yet. Add habits in Settings to start building your routine.
        </p>
      ) : (
        <ul className="space-y-2">
          {definitions.map((habit) => {
            const done = habits[habit.id] ?? false;
            return (
              <li
                key={habit.id}
                className={`flex items-center justify-between rounded-2xl border px-4 py-3 transition ${
                  done
                    ? "animate-pop border-emerald-500/40 bg-emerald-500/12"
                    : "border-slate-700/80 bg-slate-900/40 hover:border-slate-600"
                }`}
              >
                <button
                  type="button"
                  onClick={() => onToggle(habit.id)}
                  className="flex w-full items-center gap-3 text-left"
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full border ${
                      done
                        ? "border-emerald-300 bg-emerald-400 text-slate-950"
                        : "border-slate-500 text-slate-400"
                    }`}
                    aria-hidden="true"
                  >
                    {done ? <Check className="h-4 w-4" /> : null}
                  </span>
                  <span className={`font-medium ${done ? "text-emerald-100 line-through" : "text-slate-100"}`}>
                    {habit.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <p className="mt-3 text-xs text-slate-400">
        Tip: Update habit names in Settings when your routine changes.
      </p>
    </Card>
  );
}
