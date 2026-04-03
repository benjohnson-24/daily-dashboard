const pad2 = (value: number): string => String(value).padStart(2, "0");

export function isoDate(date = new Date()): string {
  // Use local calendar date (not UTC) so daily resets match the user's day.
  const year = date.getFullYear();
  const month = pad2(date.getMonth() + 1);
  const day = pad2(date.getDate());
  return `${year}-${month}-${day}`;
}

export function todayIso(): string {
  return isoDate();
}

export function formatDateLabel(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(year, (month ?? 1) - 1, day ?? 1);
  return date.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export function getMonthLabel(year: number, monthIndex: number): string {
  return new Date(year, monthIndex, 1).toLocaleDateString(undefined, {
    month: "long",
    year: "numeric",
  });
}

export function getDaysInMonth(year: number, monthIndex: number): number {
  return new Date(year, monthIndex + 1, 0).getDate();
}

export function getMonthMatrix(year: number, monthIndex: number): Array<string | null> {
  const first = new Date(year, monthIndex, 1);
  const firstWeekday = first.getDay();
  const daysInMonth = getDaysInMonth(year, monthIndex);
  const grid: Array<string | null> = [];

  for (let i = 0; i < firstWeekday; i += 1) {
    grid.push(null);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const key = isoDate(new Date(year, monthIndex, day));
    grid.push(key);
  }

  while (grid.length % 7 !== 0) {
    grid.push(null);
  }

  return grid;
}

export function isToday(dateKey: string): boolean {
  return dateKey === todayIso();
}
