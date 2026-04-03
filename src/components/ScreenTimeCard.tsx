import { Smartphone } from "lucide-react";
import { Card } from "./Card";

type ScreenTimeCardProps = {
  minutes: number;
  onChangeMinutes: (minutes: number) => void;
};

const toneForMinutes = (minutes: number) => {
  if (minutes <= 45) {
    return "Great focus range";
  }
  if (minutes <= 90) {
    return "Reasonable use";
  }
  if (minutes <= 150) {
    return "A little high today";
  }
  return "Heavy scroll day";
};

export function ScreenTimeCard({ minutes, onChangeMinutes }: ScreenTimeCardProps) {
  return (
    <Card
      title="Social Media Awareness"
      subtitle="Keep a gentle eye on your screen habits."
      icon={<Smartphone size={18} />}
    >
      <div className="flex flex-col gap-3">
        <label className="text-sm text-slate-300" htmlFor="screen-time">
          Minutes spent on social media today
        </label>
        <div className="flex items-center gap-3">
          <input
            id="screen-time"
            type="number"
            min={0}
            max={1440}
            value={minutes}
            onChange={(event) =>
              onChangeMinutes(Math.max(0, Number(event.target.value) || 0))
            }
            className="w-32 rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
          />
          <span className="text-sm text-slate-400">{toneForMinutes(minutes)}</span>
        </div>
      </div>
    </Card>
  );
}
