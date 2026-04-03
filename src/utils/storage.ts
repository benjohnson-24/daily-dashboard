import { isoDate } from "./date";
import { type AppStorage, type DailyRecord, type HabitDefinition } from "../types";

const STORAGE_KEY = "daily-dashboard-v1";

export const DEFAULT_HABITS = [
  "Morning sunlight",
  "Reading",
  "Stretching",
] as const;

const createDefaultHabits = (): HabitDefinition[] =>
  DEFAULT_HABITS.map((name) => ({
    id: crypto.randomUUID(),
    name,
  }));

const createDailyData = (habitDefinitions: HabitDefinition[]): DailyRecord => ({
  assignments: [],
  tasks: [],
  habits: Object.fromEntries(habitDefinitions.map((habit) => [habit.id, false])),
  socialMinutes: 0,
});

export const createInitialData = (dateKey = isoDate()): AppStorage => {
  const habits = createDefaultHabits();
  return {
    habits,
    daily: {
      [dateKey]: createDailyData(habits),
    },
    preferences: {
      compactMode: false,
    },
  };
};

const parseData = (raw: string | null): AppStorage | null => {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AppStorage;
  } catch {
    return null;
  }
};

export const loadAppStorage = (): AppStorage => {
  const parsed = parseData(localStorage.getItem(STORAGE_KEY));
  if (!parsed) return createInitialData();
  return ensureCurrentDay(parsed);
};

export const saveAppStorage = (data: AppStorage): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const ensureCurrentDay = (data: AppStorage, dateKey = isoDate()): AppStorage => {
  const cloned: AppStorage = structuredClone(data);
  if (!cloned.daily[dateKey]) {
    cloned.daily[dateKey] = createDailyData(cloned.habits);
  }

  const existing = cloned.daily[dateKey];
  const oldHabits = existing.habits ?? {};
  existing.habits = Object.fromEntries(
    cloned.habits.map((habit) => [habit.id, oldHabits[habit.id] ?? false]),
  );

  return cloned;
};

export const normalizeData = (data: AppStorage): AppStorage => {
  const normalized = structuredClone(data);
  for (const [dateKey, entry] of Object.entries(normalized.daily)) {
    const habitMap = entry.habits ?? {};
    normalized.daily[dateKey] = {
      ...entry,
      habits: Object.fromEntries(
        normalized.habits.map((habit) => [habit.id, habitMap[habit.id] ?? false]),
      ),
      socialMinutes: Number.isFinite(entry.socialMinutes) ? entry.socialMinutes : 0,
    };
  }
  normalized.preferences = normalized.preferences ?? { compactMode: false };
  return normalized;
};
