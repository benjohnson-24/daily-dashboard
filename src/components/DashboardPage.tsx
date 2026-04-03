import { Plus } from "lucide-react";
import { useMemo, useState } from "react";
import type { AppStorage, ItemDraft, TodoItem } from "../types";
import { todayIso } from "../utils/date";
import { ensureCurrentDay } from "../utils/storage";
import { Card } from "./Card";
import { HabitsCard } from "./HabitsCard";
import { ItemModal } from "./ItemModal";
import { MonthlyOverview } from "./MonthlyOverview";
import { ProgressCard } from "./ProgressCard";
import { ScreenTimeCard } from "./ScreenTimeCard";
import { SectionList } from "./SectionList";

type EditingState =
  | { mode: "add"; target: "assignments" | "tasks" }
  | { mode: "edit"; target: "assignments" | "tasks"; id: string }
  | null;

type DashboardPageProps = {
  appData: AppStorage;
  today: string;
  onUpdateData: (updater: (prev: AppStorage) => AppStorage) => void;
};

const emptyDraft: ItemDraft = {
  title: "",
  note: "",
  priority: "medium",
};

const getItemById = (items: TodoItem[], id: string): TodoItem | undefined =>
  items.find((item) => item.id === id);

export default function DashboardPage({
  appData,
  today,
  onUpdateData,
}: DashboardPageProps) {
  const [currentDate, setCurrentDate] = useState(today);
  const [editing, setEditing] = useState<EditingState>(null);

  const safeData = ensureCurrentDay(appData, currentDate);
  const record = safeData.daily[currentDate];

  const modalDraft = useMemo(() => {
    if (!editing || editing.mode === "add") {
      return emptyDraft;
    }
    const source =
      editing.target === "assignments" ? record.assignments : record.tasks;
    const item = getItemById(source, editing.id);
    if (!item) return emptyDraft;
    return {
      title: item.title,
      note: item.note ?? "",
      priority: item.priority ?? "medium",
    };
  }, [editing, record.assignments, record.tasks]);

  const completedCount = useMemo(() => {
    const assignmentDone = record.assignments.filter((a) => a.completed).length;
    const taskDone = record.tasks.filter((t) => t.completed).length;
    const habitsDone = Object.values(record.habits).filter(Boolean).length;
    return assignmentDone + taskDone + habitsDone;
  }, [record.assignments, record.habits, record.tasks]);

  const totalCount =
    record.assignments.length + record.tasks.length + Object.keys(record.habits).length;
  const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  const isViewingToday = currentDate === todayIso();

  const setDate = (iso: string) => {
    setCurrentDate(iso);
    onUpdateData((prev) => ensureCurrentDay(prev, iso));
  };

  const upsertItem = (
    section: "assignments" | "tasks",
    draft: ItemDraft,
    editId?: string,
  ) => {
    onUpdateData((prev) => {
      const next = ensureCurrentDay(prev, currentDate);
      const day = next.daily[currentDate];
      const list = section === "assignments" ? day.assignments : day.tasks;
      if (editId) {
        const idx = list.findIndex((item) => item.id === editId);
        if (idx >= 0) {
          list[idx] = {
            ...list[idx],
            title: draft.title,
            note: draft.note?.trim() || undefined,
            priority: draft.priority,
          };
        }
      } else {
        list.push({
          id: crypto.randomUUID(),
          title: draft.title,
          note: draft.note?.trim() || undefined,
          priority: draft.priority,
          completed: false,
        });
      }
      return next;
    });
  };

  const toggleItem = (section: "assignments" | "tasks", id: string) => {
    onUpdateData((prev) => {
      const next = ensureCurrentDay(prev, currentDate);
      const list = section === "assignments" ? next.daily[currentDate].assignments : next.daily[currentDate].tasks;
      const idx = list.findIndex((item) => item.id === id);
      if (idx >= 0) {
        list[idx] = { ...list[idx], completed: !list[idx].completed };
      }
      return next;
    });
  };

  const deleteItem = (section: "assignments" | "tasks", id: string) => {
    onUpdateData((prev) => {
      const next = ensureCurrentDay(prev, currentDate);
      const day = next.daily[currentDate];
      if (section === "assignments") {
        day.assignments = day.assignments.filter((item) => item.id !== id);
      } else {
        day.tasks = day.tasks.filter((item) => item.id !== id);
      }
      return next;
    });
  };

  const moveItem = (section: "assignments" | "tasks", id: string, direction: "up" | "down") => {
    onUpdateData((prev) => {
      const next = ensureCurrentDay(prev, currentDate);
      const list = section === "assignments" ? next.daily[currentDate].assignments : next.daily[currentDate].tasks;
      const idx = list.findIndex((item) => item.id === id);
      if (idx < 0) return next;
      const target = direction === "up" ? idx - 1 : idx + 1;
      if (target < 0 || target >= list.length) return next;
      const [item] = list.splice(idx, 1);
      list.splice(target, 0, item);
      return next;
    });
  };

  const toggleHabit = (habitId: string) => {
    onUpdateData((prev) => {
      const next = ensureCurrentDay(prev, currentDate);
      const day = next.daily[currentDate];
      day.habits[habitId] = !day.habits[habitId];
      return next;
    });
  };

  const setSocialMinutes = (minutes: number) => {
    onUpdateData((prev) => {
      const next = ensureCurrentDay(prev, currentDate);
      next.daily[currentDate].socialMinutes = Math.max(0, Math.min(1440, Math.floor(minutes)));
      return next;
    });
  };

  return (
    <div className="space-y-5">
      <header className="glass rounded-3xl px-5 py-5 shadow-2xl shadow-black/30 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Daily Dashboard
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">
              {isViewingToday ? "Today at a glance" : `Reviewing ${currentDate}`}
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              {percentage >= 80
                ? "Amazing momentum. Keep stacking wins."
                : percentage >= 50
                  ? "You're making solid progress today."
                  : "Start with one small win to build momentum."}
            </p>
          </div>
          <label className="flex flex-col gap-1 text-sm text-slate-300">
            <span className="text-xs uppercase tracking-widest text-slate-400">
              View date
            </span>
            <input
              type="date"
              value={currentDate}
              max={today}
              onChange={(event) => setDate(event.target.value)}
              className="rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-slate-100 outline-none ring-indigo-500 transition focus:ring-2"
            />
          </label>
        </div>
      </header>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="space-y-5">
          <SectionList
            title="Today's Assignments"
            subtitle="Coursework and academic deliverables."
            items={record.assignments}
            emptyMessage="No assignments yet — add your first one."
            accentClassName="text-indigo-300"
            onAdd={() => setEditing({ mode: "add", target: "assignments" })}
            onEdit={(id) => setEditing({ mode: "edit", target: "assignments", id })}
            onToggle={(id) => toggleItem("assignments", id)}
            onDelete={(id) => deleteItem("assignments", id)}
            onMoveUp={(id) => moveItem("assignments", id, "up")}
            onMoveDown={(id) => moveItem("assignments", id, "down")}
          />

          <SectionList
            title="Today's Task List"
            subtitle="Personal to-dos and quick wins."
            items={record.tasks}
            emptyMessage="Nothing here yet — plan your day in a few taps."
            accentClassName="text-violet-300"
            onAdd={() => setEditing({ mode: "add", target: "tasks" })}
            onEdit={(id) => setEditing({ mode: "edit", target: "tasks", id })}
            onToggle={(id) => toggleItem("tasks", id)}
            onDelete={(id) => deleteItem("tasks", id)}
            onMoveUp={(id) => moveItem("tasks", id, "up")}
            onMoveDown={(id) => moveItem("tasks", id, "down")}
          />
        </div>

        <div className="space-y-5">
          <ProgressCard percentage={percentage} complete={completedCount} total={totalCount} />
          <HabitsCard habits={record.habits} definitions={safeData.habits} onToggle={toggleHabit} />
          <ScreenTimeCard minutes={record.socialMinutes} onChangeMinutes={setSocialMinutes} />
        </div>
      </div>

      <MonthlyOverview selectedDate={currentDate} records={safeData.daily} onSelectDate={setDate} />

      <Card>
        <div className="flex flex-col gap-2 rounded-2xl border border-dashed border-slate-700 bg-slate-900/50 p-4 text-sm text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>Need a quick add? Use these buttons to capture something immediately.</p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setEditing({ mode: "add", target: "assignments" })}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 font-medium text-slate-100 transition hover:border-indigo-400"
            >
              <Plus className="h-4 w-4" /> Assignment
            </button>
            <button
              type="button"
              onClick={() => setEditing({ mode: "add", target: "tasks" })}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 font-medium text-slate-100 transition hover:border-violet-400"
            >
              <Plus className="h-4 w-4" /> Task
            </button>
          </div>
        </div>
      </Card>

      <ItemModal
        isOpen={Boolean(editing)}
        title={
          editing?.mode === "edit"
            ? `Edit ${editing.target === "assignments" ? "assignment" : "task"}`
            : `New ${editing?.target === "assignments" ? "assignment" : "task"}`
        }
        initialValue={modalDraft}
        onCancel={() => setEditing(null)}
        onSubmit={(draft) => {
          if (!editing) return;
          if (editing.mode === "add") {
            upsertItem(editing.target, draft);
          } else {
            upsertItem(editing.target, draft, editing.id);
          }
          setEditing(null);
        }}
      />
    </div>
  );
}
