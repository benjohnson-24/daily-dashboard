import { useEffect, useMemo, useState } from "react";
import type { ItemDraft, Priority } from "../types";

type ItemModalProps = {
  isOpen: boolean;
  title: string;
  initialValue: ItemDraft;
  onCancel: () => void;
  onSubmit: (values: ItemDraft) => void;
};

const priorityOptions: Array<{ label: string; value?: Priority }> = [
  { label: "None", value: undefined },
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" },
];

export function ItemModal({
  isOpen,
  title,
  initialValue,
  onCancel,
  onSubmit,
}: ItemModalProps) {
  const [itemTitle, setItemTitle] = useState(initialValue.title ?? "");
  const [note, setNote] = useState(initialValue.note ?? "");
  const [priority, setPriority] = useState<Priority | undefined>(initialValue.priority);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    setItemTitle(initialValue.title ?? "");
    setNote(initialValue.note ?? "");
    setPriority(initialValue.priority);
  }, [initialValue, isOpen]);

  const isDisabled = useMemo(() => !itemTitle.trim(), [itemTitle]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
      <div className="glass w-full max-w-md rounded-2xl p-5 shadow-2xl">
        <div className="mb-4 flex items-start justify-between">
          <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg px-2 py-1 text-slate-300 transition hover:bg-slate-800 hover:text-white"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Title</span>
            <input
              value={itemTitle}
              onChange={(event) => setItemTitle(event.target.value)}
              placeholder="What needs to get done?"
              className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2 text-slate-100 outline-none transition focus:border-blue-500"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Note (optional)</span>
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              rows={3}
              placeholder="Any helpful context..."
              className="w-full resize-none rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2 text-slate-100 outline-none transition focus:border-blue-500"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Priority (optional)</span>
            <select
              value={priority ?? ""}
              onChange={(event) => {
                const value = event.target.value as Priority | "";
                setPriority(value === "" ? undefined : value);
              }}
              className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2 text-slate-100 outline-none transition focus:border-blue-500"
            >
              {priorityOptions.map((option) => (
                <option key={option.label} value={option.value ?? ""}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() =>
              onSubmit({
                title: itemTitle.trim(),
                note: note.trim() || undefined,
                priority,
              })
            }
            disabled={isDisabled}
            className="rounded-xl bg-blue-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
