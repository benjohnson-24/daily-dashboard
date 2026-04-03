import { useMemo, useState } from "react";
import { LayoutDashboard, Sparkles, SlidersHorizontal } from "lucide-react";
import DashboardPage from "./components/DashboardPage";
import SettingsPage from "./components/SettingsPage";
import { type AppStorage, type ViewMode } from "./types";
import { formatDateLabel, isoDate } from "./utils/date";
import { loadAppStorage, normalizeData, saveAppStorage } from "./utils/storage";

function App() {
  const [viewMode, setViewMode] = useState<ViewMode>("dashboard");
  const [appData, setAppData] = useState<AppStorage>(() => {
    const normalized = normalizeData(loadAppStorage());
    saveAppStorage(normalized);
    return normalized;
  });
  const today = isoDate();
  const todayLabel = useMemo(() => formatDateLabel(today), [today]);

  const updateData = (updater: (prev: AppStorage) => AppStorage) => {
    setAppData((previous) => {
      const next = normalizeData(updater(previous));
      saveAppStorage(next);
      return next;
    });
  };

  const spacingClass = appData.preferences.compactMode ? "space-y-4" : "space-y-6";

  return (
    <div
      className={`mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8 ${spacingClass}`}
    >
      <header className="mb-6 rounded-3xl border border-white/10 bg-slate-900/70 p-5 shadow-2xl backdrop-blur">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-300/85">
              Daily Dashboard
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">
              Your personal life OS
            </h1>
            <p className="mt-2 text-sm text-slate-300">
              {todayLabel} · focus on what matters most.
            </p>
          </div>
          <div className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200">
            <span className="mr-1">✨</span>
            Keep the streak alive today
          </div>
        </div>
      </header>

      <nav className="mb-6 flex gap-3">
        <button
          type="button"
          onClick={() => setViewMode("dashboard")}
          className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition ${
            viewMode === "dashboard"
              ? "border-cyan-400/40 bg-cyan-500/20 text-cyan-100"
              : "border-white/10 bg-slate-900/60 text-slate-300 hover:bg-slate-800/80"
          }`}
        >
          <LayoutDashboard className="h-4 w-4" />
          Dashboard
        </button>
        <button
          type="button"
          onClick={() => setViewMode("settings")}
          className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition ${
            viewMode === "settings"
              ? "border-cyan-400/40 bg-cyan-500/20 text-cyan-100"
              : "border-white/10 bg-slate-900/60 text-slate-300 hover:bg-slate-800/80"
          }`}
        >
          <SlidersHorizontal className="h-4 w-4" />
          Settings
        </button>
      </nav>

      {viewMode === "dashboard" ? (
        <DashboardPage appData={appData} today={today} onUpdateData={updateData} />
      ) : (
        <SettingsPage appData={appData} onUpdateData={updateData} />
      )}

      <footer className="mt-10 pb-4 text-center text-xs text-slate-400">
        <p className="inline-flex items-center gap-1">
          <Sparkles className="h-3.5 w-3.5" /> Built to make daily focus feel fun.
        </p>
      </footer>
    </div>
  );
}

export default App;
