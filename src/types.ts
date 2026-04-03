export type Priority = "low" | "medium" | "high";
export type ViewMode = "dashboard" | "settings";

export interface TodoItem {
  id: string;
  title: string;
  note?: string;
  priority?: Priority;
  completed: boolean;
}

export interface ItemDraft {
  title: string;
  note?: string;
  priority?: Priority;
}

export interface HabitDefinition {
  id: string;
  name: string;
}

export interface DailyRecord {
  assignments: TodoItem[];
  tasks: TodoItem[];
  habits: Record<string, boolean>;
  socialMinutes: number;
}

export interface AppPreferences {
  compactMode: boolean;
}

export interface AppStorage {
  habits: HabitDefinition[];
  daily: Record<string, DailyRecord>;
  preferences: AppPreferences;
}
