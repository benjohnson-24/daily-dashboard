import { useState } from "react";
import { Plus, Pencil, Trash2, Sparkles, SlidersHorizontal } from "lucide-react";
import type { AppStorage, HabitDefinition } from "../types";
import { Card } from "./Card";

type SettingsPageProps = {
  appData: AppStorage;
  onUpdateData: (updater: (prev: AppStorage) => AppStorage) => void;
};

export default function SettingsPage({ appData, onUpdateData }: SettingsPageProps) {
  const habits = appData.habits;
  const [newHabitName, setNewHabitName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState("");

  const handleAddHabit = () => {
    if (!newHabitName.trim()) return;
    const name = newHabitName.trim();
    onUpdateData((prev) => {
      const next = structuredClone(prev);
      next.habits.push({
        id: crypto.randomUUID(),
        name,
      });
      for (const day of Object.values(next.daily)) {
        day.habits = {
          ...day.habits,
        };
        const newHabitId = next.habits[next.habits.length - 1].id;
        day.habits[newHabitId] = false;
      }
      return next;
    });
    setNewHabitName("");
  };

  const startEdit = (habit: HabitDefinition) => {
    setEditingId(habit.id);
    setEditingValue(habit.name);
  };

  const saveEdit = () => {
    if (!editingId || !editingValue.trim()) {
      setEditingId(null);
      return;
    }
    const updatedName = editingValue.trim();
    onUpdateData((prev) => {
      const next = structuredClone(prev);
      next.habits = next.habits.map((habit) =>
        habit.id === editingId ? { ...habit, name: updatedName } : habit,
      );
      return next;
    });
    setEditingId(null);
  };

  const removeHabit = (habitId: string) => {
    onUpdateData((prev) => {
      const next = structuredClone(prev);
      next.habits = next.habits.filter((habit) => habit.id !== habitId);
      for (const day of Object.values(next.daily)) {
        const { [habitId]: _removed, ...rest } = day.habits;
        day.habits = rest;
      }
      return next;
    });
  };

  const toggleCompactMode = () => {
    onUpdateData((prev) => {
      const next = structuredClone(prev);
      next.preferences.compactMode = !next.preferences.compactMode;
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <Card
        title="Customize habits"
        subtitle="Add, rename, or remove recurring habits for every day."
      >
        <div className="mb-4 flex flex-col gap-2 sm:flex-row">
          <input
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
            placeholder="Add a new daily habit (e.g., Journal)"
            value={newHabitName}
            onChange={(event) => setNewHabitName(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && handleAddHabit()}
          />
          <button
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-500 px-4 py-2 text-sm font-semibold text-violet-50 transition hover:bg-violet-400"
            onClick={handleAddHabit}
          >
            <Plus size={16} />
            Add habit
          </button>
        </div>
        <div className="space-y-2">
          {habits.map((habit) => (
            <div
              key={habit.id}
              className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2"
            >
              {editingId === habit.id ? (
                <input
                  autoFocus
                  value={editingValue}
                  onChange={(event) => setEditingValue(event.target.value)}
                  onBlur={saveEdit}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") saveEdit();
                    if (event.key === "Escape") setEditingId(null);
                  }}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-sm text-slate-100 focus:border-violet-500 focus:outline-none"
                />
              ) : (
                <p className="w-full text-sm text-slate-100">{habit.name}</p>
              )}
              {editingId !== habit.id && (
                <button
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-slate-100"
                  onClick={() => startEdit(habit)}
                  aria-label={`Rename ${habit.name}`}
                >
                  <Pencil size={15} />
                </button>
              )}
              <button
                className="rounded-lg p-2 text-rose-300 transition hover:bg-rose-500/20 hover:text-rose-200"
                onClick={() => removeHabit(habit.id)}
                aria-label={`Remove ${habit.name}`}
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      </Card>

      <Card
        title="Visual preferences"
        subtitle="Simple for now, designed to expand later."
        icon={<SlidersHorizontal size={18} />}
      >
        <button
          type="button"
          onClick={toggleCompactMode}
          className="flex w-full items-center justify-between rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-3 text-left transition hover:border-slate-600"
        >
          <span>
            <p className="text-sm font-semibold text-slate-100">Compact card spacing</p>
            <p className="text-xs text-slate-400">
              Useful if you prefer denser lists.
            </p>
          </span>
          <span
            className={`rounded-full px-2 py-1 text-xs font-semibold ${
              appData.preferences.compactMode
                ? "bg-emerald-500/25 text-emerald-200"
                : "bg-slate-700 text-slate-200"
            }`}
          >
            {appData.preferences.compactMode ? "On" : "Off"}
          </span>
        </button>
      </Card>

      <Card title="Future customization" subtitle="Ready for expansion.">
        <div className="rounded-xl border border-violet-500/20 bg-violet-500/10 px-4 py-3 text-sm text-violet-100">
          <p className="mb-1 inline-flex items-center gap-2 font-semibold">
            <Sparkles size={15} />
            Smart default included
          </p>
          <p className="text-violet-200/90">
            This page is intentionally simple now, but structured so visual
            preferences (themes, compact mode, reminders) can be added later
            without changing your saved data model.
          </p>
        </div>
      </Card>
    </div>
  );
}
