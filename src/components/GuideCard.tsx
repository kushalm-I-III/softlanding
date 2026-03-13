"use client";

import Link from "next/link";

type Guide = {
  id: string;
  title?: string;
  category?: string;
  university?: string;
  createdAt?: number;
  author?: { displayName?: string; university?: string } | null;
  reactions?: Array<{ type: string }>;
};

export default function GuideCard({ guide }: { guide: Guide }) {
  const accurate = guide.reactions?.filter((r) => r.type === "guide_accurate").length ?? 0;
  const outdated = guide.reactions?.filter((r) => r.type === "guide_outdated").length ?? 0;

  return (
    <Link
      href={`/guides/${guide.id}`}
      className="group block rounded-2xl border border-sky-100 bg-white/90 p-4 shadow-sm shadow-sky-100 transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-100"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 font-semibold text-slate-900 group-hover:text-emerald-800">
            {guide.title ?? ""}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            {guide.category ?? ""} · {guide.university ?? ""}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {guide.author?.displayName ?? "Anonymous"} ·{" "}
            {guide.createdAt ? new Date(guide.createdAt).toLocaleDateString() : ""}
          </p>
        </div>
      </div>
      <div className="mt-4 flex gap-2 text-[11px]">
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 font-medium text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Accurate {accurate}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 font-medium text-amber-700">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          Outdated {outdated}
        </span>
      </div>
    </Link>
  );
}
