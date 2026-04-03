import { Card } from "./Card";

interface ProgressCardProps {
  percentage: number;
  complete: number;
  total: number;
}

function getMessage(percent: number) {
  if (percent >= 90) {
    return "Outstanding work today! Keep the streak alive.";
  }
  if (percent >= 70) {
    return "Great momentum. You are doing really well.";
  }
  if (percent >= 40) {
    return "Solid progress. Keep checking off small wins.";
  }
  return "Fresh start energy. Pick one task and begin.";
}

export function ProgressCard({
  percentage,
  complete,
  total,
}: ProgressCardProps) {
  return (
    <Card
      title="Daily Progress"
      subtitle="Across assignments, tasks, and habits"
      className="overflow-hidden"
    >
      <div className="space-y-3">
        <div className="flex items-end justify-between">
          <div className="text-4xl font-semibold tracking-tight text-white">
            {percentage}%
          </div>
          <div className="text-sm text-slate-400">
            {complete}/{total} completed
          </div>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-800/90">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 transition-all duration-500 ease-out"
            style={{ width: `${percentage}%` }}
            aria-label={`${percentage}% completed`}
          />
        </div>

        <p className="text-sm text-indigo-200">{getMessage(percentage)}</p>
      </div>
    </Card>
  );
}
