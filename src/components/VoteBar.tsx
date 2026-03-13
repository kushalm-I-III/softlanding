"use client";

type VoteBarProps = {
  accurate: number;
  outdated: number;
  userVote: "guide_accurate" | "guide_outdated" | null;
  onVote: (type: "guide_accurate" | "guide_outdated") => void;
};

export default function VoteBar({ accurate, outdated, userVote, onVote }: VoteBarProps) {
  const total = accurate + outdated;
  const accuratePct = total > 0 ? (accurate / total) * 100 : 50;

  return (
    <div className="rounded-2xl border border-sky-100 bg-white/90 p-4 shadow-sm shadow-sky-100">
      <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">
        Is this guide accurate?
      </p>
      <div className="mb-3 flex h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="bg-gradient-to-r from-emerald-400 to-teal-300 transition-all"
          style={{ width: `${accuratePct}%` }}
        />
      </div>
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => onVote("guide_accurate")}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              userVote === "guide_accurate"
                ? "bg-emerald-500 text-white shadow shadow-emerald-400/60"
                : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
            }`}
          >
            Accurate ({accurate})
          </button>
          <button
            onClick={() => onVote("guide_outdated")}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              userVote === "guide_outdated"
                ? "bg-amber-400 text-white shadow shadow-amber-300/60"
                : "bg-amber-50 text-amber-700 hover:bg-amber-100"
            }`}
          >
            Outdated ({outdated})
          </button>
        </div>
      </div>
    </div>
  );
}
