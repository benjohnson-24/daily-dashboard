import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import type { DailyRecord } from "../types";
import { formatDateLabel, getMonthLabel, getMonthMatrix, isToday } from "../utils/date";
import { Card } from "./Card";

type MonthlyOverviewProps = {
  selectedDate: string;
  records: Record<string, DailyRecord>;
  onSelectDate: (date: string) => void;
};

const completionTone = (percent: number): string => {
  if (percent >= 85) return "bg-emerald-400/80 border-emerald-300";
  if (percent >= 60) return "bg-blue-400/70 border-blue-300";
  if (percent >= 35) return "bg-amber-400/70 border-amber-300";
  if (percent > 0) return "bg-zinc-500/50 border-zinc-400";
  return "bg-zinc-800/70 border-zinc-700";
};

const calcCompletion = (entry?: DailyRecord): number => {
  if (!entry) return 0;
  const total =
    entry.assignments.length + entry.tasks.length + Object.keys(entry.habits).length;
  if (total === 0) return 0;
  const doneAssignments = entry.assignments.filter((item) => item.completed).length;
  const doneTasks = entry.tasks.filter((item) => item.completed).length;
  const doneHabits = Object.values(entry.habits).filter(Boolean).length;
  return Math.round(((doneAssignments + doneTasks + doneHabits) / total) * 100);
};

export function MonthlyOverview({ selectedDate, records, onSelectDate }: MonthlyOverviewProps) {
  const selected = new Date(`${selectedDate}T00:00:00`);
  const [cursor, setCursor] = useState(() => ({
    year: selected.getFullYear(),
    month: selected.getMonth(),
  }));

  const grid = useMemo(() => getMonthMatrix(cursor.year, cursor.month), [cursor]);
  const selectedEntry = records[selectedDate];
  const selectedPercent = calcCompletion(selectedEntry);
  const assignmentsDone = selectedEntry?.assignments.filter((i) => i.completed).length ?? 0;
  const tasksDone = selectedEntry?.tasks.filter((i) => i.completed).length ?? 0;
  const habitsDone = selectedEntry
    ? Object.values(selectedEntry.habits).filter(Boolean).length
    : 0;

  return (
    <Card
      title="Monthly Overview"
      subtitle="Tap a day to see momentum and history."
      className="md:col-span-2"
      action={
        <div className="flex items-center gap-2 text-sm text-zinc-300">
          <button
            type="button"
            className="rounded-lg border border-white/10 p-1.5 hover:bg-white/10"
            onClick={() =>
              setCursor((prev) => ({
                year: prev.month === 0 ? prev.year - 1 : prev.year,
                month: prev.month === 0 ? 11 : prev.month - 1,
              }))
            }
            aria-label="Previous month"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="min-w-40 text-center font-medium">
            {getMonthLabel(cursor.year, cursor.month)}
          </span>
          <button
            type="button"
            className="rounded-lg border border-white/10 p-1.5 hover:bg-white/10"
            onClick={() =>
              setCursor((prev) => ({
                year: prev.month === 11 ? prev.year + 1 : prev.year,
                month: prev.month === 11 ? 0 : prev.month + 1,
              }))
            }
            aria-label="Next month"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="grid grid-cols-7 gap-1 text-center text-xs text-zinc-400">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((label) => (
            <div key={label}>{label}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {grid.map((dateKey, idx) => {
            if (!dateKey) return <div key={`blank-${idx}`} className="h-12" />;
            const entry = records[dateKey];
            const completion = calcCompletion(entry);
            const day = Number(dateKey.slice(8, 10));
            const isSelected = selectedDate === dateKey;
            return (
              <button
                key={dateKey}
                type="button"
                className={`h-12 rounded-xl border text-sm font-semibold transition hover:scale-[1.02] ${completionTone(completion)} ${
                  isSelected ? "ring-2 ring-white/80" : ""
                } ${isToday(dateKey) ? "shadow-[0_0_0_1px_rgba(56,189,248,0.9)]" : ""}`}
                title={`${dateKey} • ${completion}% complete`}
                onClick={() => onSelectDate(dateKey)}
              >
                {day}
              </button>
            );
          })}
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="mb-2 text-sm text-zinc-300">{formatDateLabel(selectedDate)}</div>
          <div className="grid gap-2 text-sm text-zinc-300 sm:grid-cols-2">
            <div>
              <span className="text-zinc-400">Completion:</span>{" "}
              <span className="font-semibold text-white">{selectedPercent}%</span>
            </div>
            <div>
              <span className="text-zinc-400">Habits:</span>{" "}
              <span className="font-semibold text-white">
                {habitsDone}/{Object.keys(selectedEntry?.habits ?? {}).length}
              </span>
            </div>
            <div>
              <span className="text-zinc-400">Tasks:</span>{" "}
              <span className="font-semibold text-white">
                {tasksDone}/{selectedEntry?.tasks.length ?? 0}
              </span>
            </div>
            <div>
              <span className="text-zinc-400">Assignments:</span>{" "}
              <span className="font-semibold text-white">
                {assignmentsDone}/{selectedEntry?.assignments.length ?? 0}
              </span>
            </div>
            <div className="sm:col-span-2">
              <span className="text-zinc-400">Social media:</span>{" "}
              <span className="font-semibold text-white">
                {selectedEntry?.socialMinutes ?? 0} min
              </span>
            </div>
          </div>
          {!selectedEntry ? (
            <p className="mt-3 text-xs text-zinc-500">
              No data for this day yet. Add tasks and habits to start your streak.
            </p>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
