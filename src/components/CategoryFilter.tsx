"use client";

import { GUIDE_CATEGORIES, EVENT_CATEGORIES } from "@/lib/constants";

type FilterType = "guide" | "event";

export default function CategoryFilter({
  type,
  value,
  onChange,
  placeholder = "All categories",
}: {
  type: FilterType;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  const options = type === "guide" ? GUIDE_CATEGORIES : EVENT_CATEGORIES;
  return (
    <div className="relative inline-flex items-center">
      <span className="pointer-events-none mr-2 hidden text-xs font-medium uppercase tracking-wide text-slate-500 sm:inline">
        Category
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="peer rounded-full border border-slate-700 bg-slate-900/80 px-4 py-1.5 text-xs text-slate-100 shadow-sm shadow-slate-950/70 outline-none transition placeholder:text-slate-500 hover:border-teal-400/60 focus:border-teal-400 focus:ring-1 focus:ring-teal-500/70"
      >
        <option value="">{placeholder}</option>
        {options.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </div>
  );
}
