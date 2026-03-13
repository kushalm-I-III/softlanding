"use client";

import Link from "next/link";

type Event = {
  id: string;
  title?: string;
  hostUniversity?: string;
  eventDate?: number;
  category?: string;
  author?: { displayName?: string } | null;
  reactions?: Array<{ type: string }>;
};

export default function EventCard({ event }: { event: Event }) {
  const going = event.reactions?.filter((r) => r.type === "event_going").length ?? 0;
  const interested =
    event.reactions?.filter((r) => r.type === "event_interested").length ?? 0;

  return (
    <Link
      href={`/events/${event.id}`}
      className="group block rounded-2xl border border-sky-100 bg-white/90 p-4 shadow-sm shadow-sky-100 transition hover:-translate-y-0.5 hover:border-cyan-300 hover:shadow-lg hover:shadow-cyan-100"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 font-semibold text-slate-900 group-hover:text-cyan-800">
            {event.title ?? ""}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            {event.category ?? ""} · {event.hostUniversity ?? ""}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {event.eventDate ? new Date(event.eventDate).toLocaleDateString(undefined, {
              dateStyle: "medium",
            }) : ""}
          </p>
        </div>
      </div>
      <div className="mt-4 flex gap-2 text-[11px]">
        <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 font-medium text-teal-700">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
          Going {going}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700">
          <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
          Interested {interested}
        </span>
      </div>
    </Link>
  );
}
