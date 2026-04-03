# Daily Dashboard

A polished personal productivity web app built with:

- React
- TypeScript
- Tailwind CSS
- localStorage (for all saved data)

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
npm run dev
```

3. Open the local URL shown in your terminal (typically `http://localhost:5173`).

4. Build for production (optional):

```bash
npm run build
npm run preview
```

## What the app does

### Dashboard

- **Today's Assignments**
  - Add, edit, delete, reorder
  - Title, optional note, optional priority, completed checkbox
- **Today's Task List**
  - Separate from assignments
  - Same controls and fields
- **Daily Habits**
  - Default habits included:
    - Morning sunlight
    - Reading
    - Stretching
  - Habits are recurring daily
  - Habit checks reset for each new day, while previous days remain in history
- **Daily Progress**
  - Progress bar + percent complete
  - Completion is calculated across assignments, tasks, and habits
- **Social Media Awareness**
  - Enter daily minutes spent on social media
  - Saved per day in history
- **Monthly Overview**
  - Calendar-style month view
  - Day color indicates completion intensity
  - Click any day to see that day’s summary:
    - Completion %
    - Habits done
    - Tasks done
    - Assignments done
    - Social media minutes

### Settings / Customize

- Add recurring habits
- Rename habits
- Remove habits
- Includes a simple visual preference toggle (`compactMode`) to support future UI customization growth

## How data is stored

All data is stored in your browser localStorage under:

- `daily-dashboard-v1`

Stored shape (high-level):

- `habits`: recurring habit definitions
- `daily`: per-day records keyed by date (`YYYY-MM-DD`)
  - assignments
  - tasks
  - habits completion map
  - socialMinutes
- `preferences`: UI settings (currently `compactMode`)

## Where to tweak things later

- **Visual design / global styles**: `src/styles.css`
- **Main app shell + navigation**: `src/App.tsx`
- **Dashboard behavior**: `src/components/DashboardPage.tsx`
- **Settings behavior**: `src/components/SettingsPage.tsx`
- **Monthly calendar logic/UI**: `src/components/MonthlyOverview.tsx`
- **Storage model / defaults**: `src/utils/storage.ts`
- **Date helpers**: `src/utils/date.ts`
- **Types**: `src/types.ts`
